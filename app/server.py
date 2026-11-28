# -*- coding: utf-8 -*-
"""
이음(IEUM) 로컬 웹 서버 + 회원 계정(MySQL/영구 DB) & 기기 간 데이터 동기화 + BTS 매칭 API 서버
- 정적 파일(index.html, css, js, assets)을 캐시 없이(Cache-Control: no-store) 서빙합니다.
- 다른 기종(PC, 휴대폰, 태블릿 등)에서 같은 아이디·비밀번호로 로그인해도
  가입 정보와 모든 활동 데이터(도장깨기, 가계부, 일기장, 먹거리 기록, 찜한 시장, BTS 결과, 상인 가게 정보)가
  초기화되지 않고 DB에서 그대로 유지·동기화됩니다.
"""

import datetime
import http.server
import json
import os
import posixpath
import socketserver
import sys
from urllib.parse import urlparse, parse_qs, unquote

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
BTS_DIR = os.path.join(BASE_DIR, "bts_matching")
sys.path.insert(0, BTS_DIR)

from matching_logic import calculate_personality, calculate_match_percent, rank_candidate_merchants
from init_db import init_database, get_db_connection, hash_password, DB_PATH, USE_MYSQL
import auth

MAX_BODY = 15 * 1024 * 1024
MERCHANT_CODES = tuple(
    c.strip().upper() for c in (auth.env("MERCHANT_CODES") or "IEUM-2026,IEUM2026,1234").split(",") if c.strip()
)
# 브라우저에 공개해도 되는 파일만 허용 (DB, 서버 코드, .env는 내려받을 수 없습니다)
PUBLIC_FILES = ("/", "/index.html", "/bts_matching/questions_i18n.json")
PUBLIC_DIRS = ("/css/", "/js/", "/assets/")

QUESTIONS_JSON_PATH = os.path.join(BTS_DIR, "questions_i18n.json")

# 서버 시작 시 테이블이 없으면 생성 (기존 데이터는 절대 삭제하거나 덮어쓰지 않음)
init_database()

with open(QUESTIONS_JSON_PATH, "r", encoding="utf-8") as f:
    I18N_DATA = json.load(f)


class IeumRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def send_head(self):  # GET과 HEAD 모두 여기를 거칩니다
        path = posixpath.normpath(unquote(urlparse(self.path).path))
        allowed = path in PUBLIC_FILES or (
            path.startswith(PUBLIC_DIRS) and os.path.isfile(os.path.join(BASE_DIR, path.lstrip("/")))
        )
        if not allowed or "\\" in path or "\0" in path:
            self.send_error(404)
            return None
        return super().send_head()

    def send_json(self, status_code, payload, cookies=()):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        for cookie in cookies:
            self.send_header("Set-Cookie", cookie)
        self.end_headers()
        self.wfile.write(body)

    def require_member(self):
        member = auth.current_member(self)
        if not member:
            self.send_json(401, {"error": "다시 로그인해 주세요."})
        return member

    def require_store(self, store_id):
        member = self.require_member()
        if member and (member["role"] != "merchant" or member["store_id"] != store_id):
            self.send_json(403, {"error": "본인의 가게만 수정할 수 있습니다."})
            return None
        return member

    def read_json_body(self):
        length = int(self.headers.get("Content-Length", "0") or "0")
        if length <= 0:
            return {}
        if length > MAX_BODY:
            raise ValueError("요청이 너무 큽니다.")
        raw = self.rfile.read(length).decode("utf-8")
        return json.loads(raw) if raw else {}

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        qs = parse_qs(parsed.query)

        # 소셜 로그인
        for provider in auth.PROVIDERS:
            if path == f"/auth/{provider}":
                return auth.start(self, provider)
            if path == f"/auth/{provider}/callback":
                return auth.callback(self, provider, qs)

        # 0) 로그인한 본인 정보·데이터 조회
        if path in ("/api/auth/me", "/api/user/data"):
            member = self.require_member()
            if not member:
                return
            return self.send_json(200, auth.member_payload(member))

        # 1) GET /api/test/questions?audience=customer&lang=ko
        if path == "/api/test/questions":
            audience = qs.get("audience", ["customer"])[0]
            if audience not in ("customer", "merchant"):
                audience = "customer"
            lang = qs.get("lang", ["ko"])[0]
            if lang not in ("ko", "en", "ja", "zh", "fr", "es"):
                lang = "ko"

            q_list = []
            for item in I18N_DATA["questions"][audience]:
                tr = item.get(lang) or item["ko"]
                q_list.append({
                    "qOrder": item["qOrder"],
                    "axis": item["axis"],
                    "question": tr["q"],
                    "optionA": tr["a"],
                    "optionB": tr["b"],
                })
            return self.send_json(200, {"audience": audience, "lang": lang, "questions": q_list})

        # 2) GET /api/types?lang=ko
        if path == "/api/types":
            lang = qs.get("lang", ["ko"])[0]
            if lang not in ("ko", "en", "ja", "zh", "fr", "es"):
                lang = "ko"
            types_out = {}
            for code, tr_map in I18N_DATA["types"].items():
                tr = tr_map.get(lang) or tr_map["ko"]
                types_out[code] = {
                    "typeCode": code,
                    "customerName": tr["customerName"],
                    "merchantName": tr["merchantName"],
                    "description": tr["desc"],
                }
            axes_out = {}
            for ax, ax_map in I18N_DATA["axes"].items():
                tr = ax_map.get(lang) or ax_map["ko"]
                axes_out[ax] = {
                    "leftCode": ax_map["leftCode"],
                    "rightCode": ax_map["rightCode"],
                    "name": tr["name"],
                    "leftLabel": tr["left"],
                    "rightLabel": tr["right"],
                }
            return self.send_json(200, {"types": types_out, "axes": axes_out})

        # 2-1) GET /api/stores (전체 등록 상인/가게 목록 조회)
        if path == "/api/stores":
            conn = get_db_connection()
            rows = conn.execute("""
                SELECT s.*, mp.type_code, mp.score_a, mp.score_b, mp.score_c, mp.is_visible, mp.tested_at
                FROM store s
                LEFT JOIN merchant_personality mp ON s.store_id = mp.store_id
                ORDER BY s.store_id DESC
            """).fetchall()
            conn.close()
            stores = []
            for r in rows:
                stores.append({
                    "storeId": r["store_id"],
                    "storeName": r["store_name"],
                    "marketId": r["market_id"],
                    "marketName": r["market_name"],
                    "menus": [m.strip() for m in (r["menus"] or "").split(",") if m.strip()],
                    "intro": r["intro"] or "",
                    "photoUrl": r["photo_url"] or "assets/bg.jpg",
                    "emoji": r["emoji"] or "🏪",
                    "avatarBg": r["avatar_bg"] or "#F3D6CE",
                    "typeCode": r["type_code"],
                    "scores": {"A": r["score_a"], "B": r["score_b"], "C": r["score_c"]} if r["type_code"] else None,
                    "isVisible": bool(r["is_visible"]) if r["is_visible"] is not None else True,
                    "testedAt": str(r["tested_at"]) if r["tested_at"] else None,
                })
            return self.send_json(200, {"stores": stores})

        # 3) GET /api/merchant/personality?storeId=1
        if path == "/api/merchant/personality":
            store_id = int(qs.get("storeId", ["1"])[0])
            conn = get_db_connection()
            row = conn.execute("""
                SELECT s.*, mp.type_code, mp.score_a, mp.score_b, mp.score_c, mp.is_visible, mp.tested_at
                FROM store s
                LEFT JOIN merchant_personality mp ON s.store_id = mp.store_id
                WHERE s.store_id = ?
            """, (store_id,)).fetchone()
            all_stores = conn.execute("""
                SELECT s.store_id, s.store_name, s.market_name, mp.type_code, mp.is_visible
                FROM store s
                LEFT JOIN merchant_personality mp ON s.store_id = mp.store_id
                ORDER BY s.store_id
            """).fetchall()
            conn.close()

            if not row:
                return self.send_json(404, {"error": "가게 정보를 찾을 수 없습니다."})

            return self.send_json(200, {
                "storeId": row["store_id"],
                "storeName": row["store_name"],
                "marketId": row["market_id"],
                "marketName": row["market_name"],
                "menus": [m.strip() for m in (row["menus"] or "").split(",") if m.strip()],
                "intro": row["intro"] or "",
                "photoUrl": row["photo_url"] or "assets/bg.jpg",
                "emoji": row["emoji"] or "🏪",
                "avatarBg": row["avatar_bg"] or "#F3D6CE",
                "lat": row["lat"],
                "lng": row["lng"],
                "hasPersonality": bool(row["type_code"]),
                "typeCode": row["type_code"],
                "scores": {"A": row["score_a"], "B": row["score_b"], "C": row["score_c"]} if row["type_code"] else None,
                "isVisible": bool(row["is_visible"]) if row["is_visible"] is not None else True,
                "testedAt": str(row["tested_at"]) if row["tested_at"] else None,
                "stores": [dict(r) for r in all_stores]
            })

        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path

        # A) POST /api/auth/signup (회원가입: 아이디·비밀번호·역할·가게 및 초기 데이터를 DB에 영구 저장)
        if path == "/api/auth/signup":
            try:
                body = self.read_json_body()
                login_id = str(body.get("loginId", "")).strip()
                password = str(body.get("password", "")).strip()
                nickname = str(body.get("nickname", "")).strip() or login_id
                role = str(body.get("role", "customer")).strip()
                if role not in ("customer", "merchant"):
                    role = "customer"

                if not login_id or not password:
                    return self.send_json(400, {"error": "아이디와 비밀번호를 모두 입력해 주세요."})

                if login_id != auth.clean(login_id) or len(login_id) > 50:
                    return self.send_json(400, {"error": "아이디에 사용할 수 없는 문자가 있습니다."})
                if len(password) < 4:
                    return self.send_json(400, {"error": "비밀번호는 4자 이상 입력해 주세요."})
                nickname = auth.clean(nickname)[:50] or login_id

                if login_id.lower().startswith(auth.SOCIAL_PREFIXES):
                    return self.send_json(400, {"error": "'kakao_', 'google_'로 시작하는 아이디는 사용할 수 없습니다."})

                conn = get_db_connection()
                existing = conn.execute("SELECT member_id FROM member WHERE login_id = ?", (login_id,)).fetchone()
                if existing:
                    conn.close()
                    return self.send_json(409, {"error": f"'{login_id}'은(는) 이미 가입된 아이디입니다. 로그인 탭을 이용해 주세요."})

                store_id = None
                store_name = ""

                # 상인 회원가입인 경우 상인 코드 검증 후 신규 가게(store)를 DB에 생성
                if role == "merchant":
                    merchant_code = str(body.get("merchantCode", "")).strip().upper()
                    if merchant_code not in MERCHANT_CODES:
                        conn.close()
                        return self.send_json(403, {"error": "유효하지 않은 상인 코드입니다. (발급 코드: IEUM-2026)"})

                    store_name = auth.clean(body.get("storeName", "")).strip()[:20]
                    market_id = auth.clean(body.get("marketId", "gwangjang")).strip()
                    market_name = auth.clean(body.get("marketName", "광장시장")).strip()
                    menus_raw = body.get("menus", [])
                    if isinstance(menus_raw, list):
                        menus_str = ",".join(auth.clean(x).strip() for x in menus_raw[:3] if auth.clean(x).strip())
                    else:
                        menus_str = ",".join(x.strip() for x in auth.clean(menus_raw).split(",")[:3] if x.strip())
                    intro = auth.clean(body.get("intro", "")).strip()[:40]
                    emoji = auth.clean(body.get("emoji", "🏪")).strip() or "🏪"
                    avatar_bg = auth.clean(body.get("avatarBg", "#F4D1AE")).strip() or "#F4D1AE"

                    if not store_name or not menus_str:
                        conn.close()
                        return self.send_json(400, {"error": "상인 회원가입 시 가게 이름과 대표 메뉴는 필수입니다."})

                    cur_s = conn.execute("""
                        INSERT INTO store (store_name, market_id, market_name, menus, intro, photo_url, emoji, avatar_bg, lat, lng, is_hidden)
                        VALUES (?, ?, ?, ?, ?, 'assets/bg.jpg', ?, ?, 37.5700, 126.9990, 0)
                    """, (store_name, market_id, market_name, menus_str, intro, emoji, avatar_bg))
                    store_id = cur_s.lastrowid

                user_data = body.get("userData") if isinstance(body.get("userData"), dict) else {}
                user_data_str = json.dumps(user_data, ensure_ascii=False)
                pw_hash = auth.make_password_hash(password)

                conn.execute("""
                    INSERT INTO member (login_id, password_hash, nickname, role, store_id, user_data_json)
                    VALUES (?, ?, ?, ?, ?, ?)
                """, (login_id, pw_hash, nickname, role, store_id, user_data_str))
                conn.commit()
                conn.close()

                return self.send_json(200, {
                    "ok": True,
                    "loginId": login_id,
                    "nickname": nickname,
                    "role": role,
                    "storeId": store_id,
                    "storeName": store_name,
                    "userData": user_data,
                }, [auth.session_cookie(login_id)])
            except Exception as e:
                return self.send_json(400, {"error": str(e)})

        # B) POST /api/auth/login (아이디·비밀번호 확인 후 세션 쿠키 발급)
        if path == "/api/auth/login":
            try:
                body = self.read_json_body()
                login_id = str(body.get("loginId", "")).strip()
                password = str(body.get("password", "")).strip()
                if not login_id or not password:
                    return self.send_json(400, {"error": "아이디와 비밀번호를 입력해 주세요."})
                member = auth.find_member(login_id)
                if not member or not auth.check_password(password, member["password_hash"]):
                    return self.send_json(401, {"error": "아이디 또는 비밀번호가 일치하지 않습니다."})
                return self.send_json(200, auth.member_payload(member), [auth.session_cookie(member["login_id"])])
            except Exception as e:
                return self.send_json(400, {"error": str(e)})

        # C) POST /api/user/data (로그인한 본인 데이터만 저장)
        if path == "/api/user/data":
            try:
                member = self.require_member()
                if not member:
                    return
                body = self.read_json_body()
                user_data = body.get("userData")
                if str(body.get("loginId", "")) != member["login_id"] or not isinstance(user_data, dict):
                    return self.send_json(403, {"error": "본인의 데이터만 저장할 수 있습니다."})
                conn = get_db_connection()
                conn.execute(
                    "UPDATE member SET user_data_json = ? WHERE login_id = ?",
                    (json.dumps(user_data, ensure_ascii=False), member["login_id"]),
                )
                conn.commit()
                conn.close()
                return self.send_json(200, {"ok": True, "loginId": member["login_id"]})
            except Exception as e:
                return self.send_json(400, {"error": str(e)})

        # 3-1) POST /api/merchant/register (신규 상인 · 가게 등록 API)
        if path == "/api/merchant/register":
            try:
                member = self.require_member()
                if not member:
                    return
                body = self.read_json_body()
                merchant_code = str(body.get("merchantCode", "")).strip().upper()
                if merchant_code not in MERCHANT_CODES:
                    return self.send_json(403, {"error": "유효하지 않은 상인 코드입니다. (발급 코드: IEUM-2026)"})

                store_name = auth.clean(body.get("storeName", "")).strip()[:20]
                market_id = auth.clean(body.get("marketId", "gwangjang")).strip()
                market_name = auth.clean(body.get("marketName", "광장시장")).strip()
                menus_raw = body.get("menus", [])
                if isinstance(menus_raw, list):
                    menus_str = ",".join(auth.clean(x).strip() for x in menus_raw[:3] if auth.clean(x).strip())
                else:
                    menus_str = ",".join(x.strip() for x in auth.clean(menus_raw).split(",")[:3] if x.strip())
                intro = auth.clean(body.get("intro", "")).strip()[:40]
                emoji = auth.clean(body.get("emoji", "🏪")).strip() or "🏪"
                avatar_bg = auth.clean(body.get("avatarBg", "#F4D1AE")).strip() or "#F4D1AE"

                if not store_name or not menus_str:
                    return self.send_json(400, {"error": "가게 이름과 대표 메뉴는 필수입니다."})

                conn = get_db_connection()
                cur = conn.execute("""
                    INSERT INTO store (store_name, market_id, market_name, menus, intro, photo_url, emoji, avatar_bg, lat, lng, is_hidden)
                    VALUES (?, ?, ?, ?, ?, 'assets/bg.jpg', ?, ?, 37.5700, 126.9990, 0)
                """, (store_name, market_id, market_name, menus_str, intro, emoji, avatar_bg))
                new_store_id = cur.lastrowid

                conn.execute("UPDATE member SET role = 'merchant', store_id = ? WHERE login_id = ?",
                             (new_store_id, member["login_id"]))

                conn.commit()
                conn.close()

                return self.send_json(200, {
                    "ok": True,
                    "storeId": new_store_id,
                    "storeName": store_name,
                    "marketId": market_id,
                    "marketName": market_name,
                    "menus": [m.strip() for m in menus_str.split(",") if m.strip()],
                    "intro": intro,
                    "emoji": emoji,
                    "avatarBg": avatar_bg,
                })
            except Exception as e:
                return self.send_json(400, {"error": str(e)})

        # 4) POST /api/merchant/personality (상인 답 9개를 받아 서버에서 점수 계산 후 DB 저장)
        if path == "/api/merchant/personality":
            try:
                body = self.read_json_body()
                store_id = int(body.get("storeId", 1))
                if not self.require_store(store_id):
                    return

                answers = body.get("answers")
                conn = get_db_connection()

                if "profile" in body and isinstance(body["profile"], dict):
                    pf = body["profile"]
                    store_name = auth.clean(pf.get("storeName", "")).strip()[:20]
                    market_id = auth.clean(pf.get("marketId", "gwangjang")).strip()
                    market_name = auth.clean(pf.get("marketName", "광장시장")).strip()
                    menus_raw = pf.get("menus", [])
                    if isinstance(menus_raw, list):
                        menus_str = ",".join(auth.clean(x).strip() for x in menus_raw[:3] if auth.clean(x).strip())
                    else:
                        menus_str = ",".join(x.strip() for x in auth.clean(menus_raw).split(",")[:3] if x.strip())
                    intro = auth.clean(pf.get("intro", "")).strip()[:40]
                    is_visible = 1 if pf.get("isVisible", True) else 0

                    if store_name and menus_str:
                        conn.execute("""
                            UPDATE store
                            SET store_name = ?, market_id = ?, market_name = ?, menus = ?, intro = ?
                            WHERE store_id = ?
                        """, (store_name, market_id, market_name, menus_str, intro, store_id))
                        conn.execute("""
                            UPDATE merchant_personality SET is_visible = ? WHERE store_id = ?
                        """, (is_visible, store_id))

                result_data = None
                if answers:
                    calc = calculate_personality(answers)
                    now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
                    is_vis = 1 if body.get("isVisible", True) else 0

                    existing_mp = conn.execute("SELECT store_id FROM merchant_personality WHERE store_id = ?", (store_id,)).fetchone()
                    if existing_mp:
                        conn.execute("""
                            UPDATE merchant_personality
                            SET type_code = ?, score_a = ?, score_b = ?, score_c = ?, is_visible = ?, tested_at = ?
                            WHERE store_id = ?
                        """, (calc["typeCode"], calc["scores"]["A"], calc["scores"]["B"], calc["scores"]["C"], is_vis, now_str, store_id))
                    else:
                        conn.execute("""
                            INSERT INTO merchant_personality (store_id, type_code, score_a, score_b, score_c, is_visible, tested_at)
                            VALUES (?, ?, ?, ?, ?, ?, ?)
                        """, (store_id, calc["typeCode"], calc["scores"]["A"], calc["scores"]["B"], calc["scores"]["C"], is_vis, now_str))

                    result_data = {
                        "storeId": store_id,
                        "typeCode": calc["typeCode"],
                        "scores": calc["scores"],
                        "testedAt": now_str,
                    }

                conn.commit()
                conn.close()
                return self.send_json(200, result_data or {"ok": True, "storeId": store_id})
            except Exception as e:
                return self.send_json(400, {"error": str(e)})

        # 5) POST /api/match
        if path == "/api/match":
            try:
                body = self.read_json_body()
                lang = body.get("lang", "ko")
                if lang not in ("ko", "en", "ja", "zh", "fr", "es"):
                    lang = "ko"

                if "answers" in body and isinstance(body["answers"], list):
                    calc = calculate_personality(body["answers"])
                    customer_scores = calc["scores"]
                    customer_type = calc["typeCode"]
                else:
                    customer_scores = body.get("scores") or {"A": 3, "B": 1, "C": 3}
                    from matching_logic import type_code_from_scores
                    customer_type = type_code_from_scores(
                        int(customer_scores["A"]), int(customer_scores["B"]), int(customer_scores["C"])
                    )

                market_id = body.get("marketId")

                conn = get_db_connection()
                rows = conn.execute("""
                    SELECT s.*, mp.type_code, mp.score_a, mp.score_b, mp.score_c, mp.is_visible, mp.tested_at
                    FROM store s
                    INNER JOIN merchant_personality mp ON s.store_id = mp.store_id
                """).fetchall()
                conn.close()

                candidates = []
                for r in rows:
                    t_code = r["type_code"]
                    tr_type = (I18N_DATA["types"].get(t_code, {}).get(lang)
                               or I18N_DATA["types"].get(t_code, {}).get("ko")
                               or {})
                    menus_list = [m.strip() for m in (r["menus"] or "").split(",") if m.strip()]
                    candidates.append({
                        "storeId": r["store_id"],
                        "storeName": r["store_name"],
                        "marketId": r["market_id"],
                        "marketName": r["market_name"],
                        "typeCode": t_code,
                        "typeName": tr_type.get("merchantName", t_code),
                        "scores": {"A": r["score_a"], "B": r["score_b"], "C": r["score_c"]},
                        "intro": r["intro"] or "",
                        "menus": menus_list,
                        "photoUrl": r["photo_url"] or "assets/bg.jpg",
                        "emoji": r["emoji"] or "🏪",
                        "avatarBg": r["avatar_bg"] or "#F3D6CE",
                        "lat": r["lat"],
                        "lng": r["lng"],
                        "isVisible": bool(r["is_visible"]),
                        "isHidden": bool(r["is_hidden"]),
                    })

                matched = rank_candidate_merchants(customer_scores, candidates, market_id=market_id, limit=3)
                cust_type_tr = (I18N_DATA["types"].get(customer_type, {}).get(lang)
                                or I18N_DATA["types"].get(customer_type, {}).get("ko")
                                or {})

                return self.send_json(200, {
                    "customerType": customer_type,
                    "customerTypeName": cust_type_tr.get("customerName", customer_type),
                    "customerDescription": cust_type_tr.get("desc", ""),
                    "scores": customer_scores,
                    "merchants": matched,
                })
            except Exception as e:
                return self.send_json(400, {"error": str(e)})

        return self.send_json(404, {"error": "Not found"})

    def do_PATCH(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/merchant/personality/visibility":
            try:
                body = self.read_json_body()
                store_id = int(body.get("storeId", 1))
                if not self.require_store(store_id):
                    return
                is_visible = 1 if body.get("isVisible", True) else 0
                conn = get_db_connection()
                conn.execute("UPDATE merchant_personality SET is_visible = ? WHERE store_id = ?", (is_visible, store_id))
                conn.commit()
                conn.close()
                return self.send_json(200, {"storeId": store_id, "isVisible": bool(is_visible)})
            except Exception as e:
                return self.send_json(400, {"error": str(e)})
        return self.send_json(404, {"error": "Not found"})


class ReusableTCPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    os.chdir(BASE_DIR)
    with ReusableTCPServer(("0.0.0.0", auth.PORT), IeumRequestHandler) as httpd:
        print(f"이음 서버 실행 중: {auth.BASE_URL}", flush=True)
        for p in auth.PROVIDERS:
            print(f"  {p} 리다이렉트 URI: {auth.callback_url(p)}", flush=True)
        httpd.serve_forever()
