# -*- coding: utf-8 -*-
"""
로그인 보안 + 소셜 로그인(카카오·구글)
- 로그인에 성공하면 서명된 HttpOnly 쿠키를 발급하고, 개인 데이터 API는 이 쿠키로 본인을 확인합니다.
- 키는 코드에 적지 않고 환경변수(내 컴퓨터에서는 .env 파일)에서 읽습니다.
"""

import hashlib
import hmac
import json
import os
import secrets
import time
import urllib.error
import urllib.request
from http.cookies import SimpleCookie
from urllib.parse import urlencode

from init_db import get_db_connection

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def _load_env():
    # 최상위 .env가 먼저이고, 없는 값은 예전 kakao-auth-server/.env에서 가져옵니다.
    for path in (os.path.join(ROOT_DIR, ".env"), os.path.join(ROOT_DIR, "kakao-auth-server", ".env")):
        if not os.path.exists(path):
            continue
        with open(path, "r", encoding="utf-8-sig") as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    key, value = line.split("=", 1)
                    if key.strip() != "PORT":
                        os.environ.setdefault(key.strip(), value.strip().strip("\"'"))


_load_env()


def env(name):
    return os.environ.get(name, "").strip()


PORT = int(env("PORT") or 5173)
# Render는 RENDER_EXTERNAL_URL을 자동으로 넣어 줍니다.
BASE_URL = (env("BASE_URL") or env("RENDER_EXTERNAL_URL") or f"http://localhost:{PORT}").rstrip("/")
SECRET_KEY = (env("SECRET_KEY") or secrets.token_hex(32)).encode()  # 없으면 재시작 때마다 다시 로그인
SESSION_AGE = 60 * 60 * 24 * 7
SESSION_COOKIE = "ieum_session"
SOCIAL_PREFIXES = ("kakao_", "google_")

PROVIDERS = {
    "kakao": {
        "authorize": "https://kauth.kakao.com/oauth/authorize",
        "token": "https://kauth.kakao.com/oauth/token",
        "user": "https://kapi.kakao.com/v2/user/me",
        "id": "KAKAO_REST_API_KEY", "secret": "KAKAO_CLIENT_SECRET", "extra": {},
    },
    "google": {
        "authorize": "https://accounts.google.com/o/oauth2/v2/auth",
        "token": "https://oauth2.googleapis.com/token",
        "user": "https://www.googleapis.com/oauth2/v2/userinfo",
        "id": "GOOGLE_CLIENT_ID", "secret": "GOOGLE_CLIENT_SECRET",
        "extra": {"scope": "openid profile", "prompt": "select_account"},
    },
}


# ---------- 비밀번호 ----------
def make_password_hash(password):
    salt = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 200_000).hex()
    return f"p2${salt}${digest}"  # 길이 100자 이내 (DB 컬럼 128자)


def check_password(password, stored):
    if stored.startswith("p2$"):
        _, salt, digest = stored.split("$")
        new = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 200_000).hex()
        return hmac.compare_digest(new, digest)
    # 예전에 가입한 계정(SHA-256)
    return hmac.compare_digest(hashlib.sha256(password.encode()).hexdigest(), stored)


# ---------- 쿠키 · 세션 ----------
def cookie_header(name, value, max_age):
    secure = "; Secure" if BASE_URL.startswith("https://") else ""
    return f"{name}={value}; Path=/; Max-Age={max_age}; HttpOnly; SameSite=Lax{secure}"


def read_cookie(handler, name):
    jar = SimpleCookie()
    try:
        jar.load(handler.headers.get("Cookie", ""))
    except Exception:
        return ""
    return jar[name].value if name in jar else ""


def find_member(login_id):
    conn = get_db_connection()
    row = conn.execute("""
        SELECT m.*, s.store_name FROM member m
        LEFT JOIN store s ON m.store_id = s.store_id
        WHERE m.login_id = ?
    """, (login_id,)).fetchone()
    conn.close()
    return row


def _sign(payload, member):
    msg = f"{payload}|{member['created_at']}".encode()
    return hmac.new(SECRET_KEY, msg, hashlib.sha256).hexdigest()


def session_cookie(login_id):
    payload = f"{login_id.encode().hex()}.{int(time.time()) + SESSION_AGE}"
    return cookie_header(SESSION_COOKIE, f"{payload}.{_sign(payload, find_member(login_id))}", SESSION_AGE)


def current_member(handler):
    """쿠키가 올바르면 회원 정보를, 아니면 None을 돌려줍니다."""
    try:
        hex_id, expires, signature = read_cookie(handler, SESSION_COOKIE).split(".")
        if int(expires) < time.time():
            return None
        member = find_member(bytes.fromhex(hex_id).decode())
        if member and hmac.compare_digest(_sign(f"{hex_id}.{expires}", member), signature):
            return member
    except Exception:
        pass
    return None


def member_payload(member):
    return {
        "ok": True,
        "loginId": member["login_id"],
        "nickname": member["nickname"],
        "role": member["role"],
        "storeId": member["store_id"],
        "storeName": member["store_name"] or "",
        "userData": json.loads(member["user_data_json"] or "{}"),
    }


# ---------- 소셜 로그인 ----------
def redirect(handler, location, cookies=()):
    handler.send_response(302)
    handler.send_header("Location", location)
    for c in cookies:
        handler.send_header("Set-Cookie", c)
    handler.end_headers()


def callback_url(provider):
    return f"{BASE_URL}/auth/{provider}/callback"


def start(handler, provider):
    cfg = PROVIDERS[provider]
    if not env(cfg["id"]) or (provider == "google" and not env(cfg["secret"])):
        return redirect(handler, "/?social_error=no_key")
    state = secrets.token_urlsafe(24)
    query = {"response_type": "code", "client_id": env(cfg["id"]),
             "redirect_uri": callback_url(provider), "state": state, **cfg["extra"]}
    redirect(handler, f"{cfg['authorize']}?{urlencode(query)}",
             [cookie_header(f"{provider}_state", state, 600)])


def _request_json(url, data=None, headers=None):
    body = urlencode(data).encode() if data else None
    req = urllib.request.Request(url, data=body, headers=headers or {})
    with urllib.request.urlopen(req, timeout=10) as res:
        return json.loads(res.read().decode("utf-8"))


def _fetch_profile(provider, code):
    cfg = PROVIDERS[provider]
    form = {"grant_type": "authorization_code", "client_id": env(cfg["id"]),
            "redirect_uri": callback_url(provider), "code": code}
    if env(cfg["secret"]):
        form["client_secret"] = env(cfg["secret"])
    token = _request_json(cfg["token"], data=form,
                          headers={"Content-Type": "application/x-www-form-urlencoded;charset=utf-8"})
    user = _request_json(cfg["user"], headers={"Authorization": f"Bearer {token['access_token']}"})
    if provider == "kakao":
        nickname = (((user.get("kakao_account") or {}).get("profile") or {}).get("nickname")
                    or (user.get("properties") or {}).get("nickname"))
    else:
        nickname = user.get("name")
    return str(user["id"]), clean(nickname or "손님")[:50]


def clean(text):
    """화면에 HTML로 삽입돼도 안전하도록 특수문자를 제거합니다."""
    return "".join(ch for ch in str(text) if ch not in "<>\"'`&\\")


def _save_social_member(login_id, nickname):
    if find_member(login_id):
        return
    data = {k: "[]" for k in ("ieum.likes", "ieum.stamps", "ieum.records", "ieum.expenses", "ieum.diaries")}
    data.update({"ieum.last_bts": "", "ieum.last_bts_v2": "",
                 "ieum.crew": json.dumps({"name": f"{nickname}의 시장 기록장", "code": "IEUM-2026",
                                          "members": [nickname]}, ensure_ascii=False)})
    conn = get_db_connection()
    conn.execute("""
        INSERT INTO member (login_id, password_hash, nickname, role, store_id, user_data_json)
        VALUES (?, 'SOCIAL_OAUTH', ?, 'customer', NULL, ?)
    """, (login_id, nickname, json.dumps(data, ensure_ascii=False)))
    conn.commit()
    conn.close()


def callback(handler, provider, qs):
    clear = cookie_header(f"{provider}_state", "", 0)
    state = qs.get("state", [""])[0]
    saved = read_cookie(handler, f"{provider}_state")
    if not saved or not hmac.compare_digest(state.encode(), saved.encode()):
        return redirect(handler, "/?social_error=state", [clear])
    code = qs.get("code", [""])[0]
    if not code:
        return redirect(handler, "/?social_error=cancel", [clear])
    try:
        social_id, nickname = _fetch_profile(provider, code)
        login_id = f"{provider}_{social_id}"[:50]
        _save_social_member(login_id, nickname)
    except urllib.error.HTTPError as e:
        print(f"[{provider} 로그인 오류]", e.code, e.read().decode("utf-8", "replace"), flush=True)
        return redirect(handler, "/?social_error=failed", [clear])
    except Exception as e:
        print(f"[{provider} 로그인 오류]", repr(e), flush=True)
        return redirect(handler, "/?social_error=failed", [clear])
    redirect(handler, "/?social=ok", [clear, session_cookie(login_id)])
