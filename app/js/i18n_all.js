/**
 * 이음 (IEUM) — 6개 언어 전체 다국어 번역 사전 및 번역 헬퍼
 * 지원 언어: ko (한국어), en (English), ja (日本語), zh (中文), fr (Français), es (Español)
 */

window.IEUM_SIDO_NAMES = {
  '전체': { ko: '전체', en: 'All', ja: '全体', zh: '全部', fr: 'Tout', es: 'Todo' },
  '전국': { ko: '전국 (17개 시·도)', en: 'All Korea (17 Regions)', ja: '全国 (17市・道)', zh: '全国 (17个市·道)', fr: 'Toute la Corée (17)', es: 'Toda Corea (17)' },
  '서울': { ko: '서울', en: 'Seoul', ja: 'ソウル', zh: '首尔', fr: 'Séoul', es: 'Seúl' },
  '경기': { ko: '경기', en: 'Gyeonggi', ja: '京畿', zh: '京畿', fr: 'Gyeonggi', es: 'Gyeonggi' },
  '인천': { ko: '인천', en: 'Incheon', ja: '仁川', zh: '仁川', fr: 'Incheon', es: 'Incheon' },
  '강원': { ko: '강원', en: 'Gangwon', ja: '江原', zh: '江原', fr: 'Gangwon', es: 'Gangwon' },
  '충북': { ko: '충북', en: 'Chungbuk', ja: '忠北', zh: '忠北', fr: 'Chungbuk', es: 'Chungbuk' },
  '충남': { ko: '충남', en: 'Chungnam', ja: '忠南', zh: '忠南', fr: 'Chungnam', es: 'Chungnam' },
  '대전': { ko: '대전', en: 'Daejeon', ja: '大田', zh: '大田', fr: 'Daejeon', es: 'Daejeon' },
  '세종': { ko: '세종', en: 'Sejong', ja: '世宗', zh: '世宗', fr: 'Sejong', es: 'Sejong' },
  '전북': { ko: '전북', en: 'Jeonbuk', ja: '全北', zh: '全北', fr: 'Jeonbuk', es: 'Jeonbuk' },
  '광주': { ko: '광주', en: 'Gwangju', ja: '光州', zh: '光州', fr: 'Gwangju', es: 'Gwangju' },
  '전남': { ko: '전남', en: 'Jeonnam', ja: '全南', zh: '全南', fr: 'Jeonnam', es: 'Jeonnam' },
  '대구': { ko: '대구', en: 'Daegu', ja: '大邱', zh: '大邱', fr: 'Daegu', es: 'Daegu' },
  '경북': { ko: '경북', en: 'Gyeongbuk', ja: '慶北', zh: '庆北', fr: 'Gyeongbuk', es: 'Gyeongbuk' },
  '부산': { ko: '부산', en: 'Busan', ja: '釜山', zh: '釜山', fr: 'Busan', es: 'Busan' },
  '울산': { ko: '울산', en: 'Ulsan', ja: '蔚山', zh: '蔚山', fr: 'Ulsan', es: 'Ulsan' },
  '경남': { ko: '경남', en: 'Gyeongnam', ja: '慶南', zh: '庆南', fr: 'Gyeongnam', es: 'Gyeongnam' },
  '제주': { ko: '제주', en: 'Jeju', ja: '済州', zh: '济州', fr: 'Jeju', es: 'Jeju' },
};

/* ---------- 전체 UI 텍스트 6개 언어 사전 ---------- */
window.IEUM_UI = {
  ko: {
    brandTitle: '전통시장 지도',
    brandDesc: '전국의 대표 전통시장을 한눈에,\n숨은 맛과 이야기를 찾아보세요.',
    drawerSlogan: '이음 · 사람과 전통시장을 이음하다',
    drawerLangTitle: '다국어 설정 (Language)',
    drawerMenuTitle: '전체 서비스 메뉴',
    navHome: '🗺️ 전통시장 지도 (홈)',
    navMerchant: '🧣 대표 상인 소개',
    navBts: '✨ BTS TEST (베스트 시장 테스트)',
    navStamp: '🚩 도장깨기 · 나의 시장 기록장',
    navNews: '📸 전통 뉴스 · 시장 이벤트',
    navSettings: '⚙️ 앱 설정 · 개인정보 처리방침',

    searchPlaceholder: '전국 1,403개 시장명 또는 지역 검색',
    featuredBadge: '대표',
    emptySearch: '검색 결과가 없어요. 다른 시장명이나 지역으로 찾아보세요.',
    eventTitle: '시장 이벤트',
    eventSub: '지금 열리는 전통시장 행사와 축제!',
    tabMerchant: '상인소개',
    tabHome: '홈',
    tabStamp: '도장깨기',

    featLabel: '특징',
    addrLabel: '주소',
    hoursLabel: '운영시간',
    closedLabel: '휴무일',
    foodLabel: '대표 먹거리',
    routeBtn: '길찾기',
    courseBtn: '추천 코스 · 인증',
    feedBtn: '시장 소식 보기',

    // 상인소개 & BTS TEST
    btsHeroTitle: '나와 찰떡궁합인<br/>전통시장 &amp; 상인은 누구?',
    btsHeroDesc: '소통·취향·가치 9문항으로 알아보는<br/>나만의 전통시장 &amp; 명물 상인 매칭 테스트 (약 1분)',
    startBtsBtn: 'BTS 테스트 시작하기',
    prevBtsBtn: '지난 결과 보기',
    merchantSecTitle: '정(情)이 넘치는 대표 상인 이야기',
    merchantSecSub: '초상권·인터뷰 동의 완료 상인',
    allMerchantsBtn: '전체 대표 점포 (15곳)',
    viewOnMapBtn: '지도에서 시장 보기',
    directRouteBtn: '바로 길찾기',
    closeBtn: '닫기 ✕',
    prevQBtn: '← 이전 질문으로',
    btsResModalTitle: '🎉 나의 BTS 테스트 결과',
    btsMatchBadge: '찰떡 추천 시장 & 상인',
    shareResBtn: '결과 공유하기',
    retryBtsBtn: '다시 테스트하기',

    // 도장깨기 (나의 시장 기록장)
    stampHeaderTitle: '전통시장 도장깨기',
    crewBtn: '함께 깨기 👥',
    statStampsLabel: '인증 시장',
    statSidosLabel: '방문 시·도',
    statPhotosLabel: '앨범 사진',
    myMapTitle: '나의 시장 지도',
    saveShareBtn: '저장·공유',
    openCheckinBtn: '전통시장 방문 인증하기 (GPS · 사진)',
    backNationalBtn: '← 전국 지도로 보기',
    courseSecTitle: '시장별 추천 코스',
    albumSecTitle: '시장 앨범',
    addPhotoBtn: '+ 사진 추가',
    recordSecTitle: '먹거리 · 시장 기록장',
    addRecordBtn: '+ 기록 추가',
    recFoodLabel: '먹은 음식',
    recGoodsLabel: '산 물건',
    recMerchantLabel: '만난 상인',
    expenseSecTitle: '시장 가계부',
    addExpenseBtn: '+ 지출 추가',
    diarySecTitle: '시장 일기장',
    addDiaryBtn: '+ 일기 쓰기',
    calSecTitle: '방문 캘린더',
    delBtn: '삭제',
    noRecordYet: '아직 기록이 없어요. [+ 추가] 버튼으로 남겨보세요!',

    // 전통 뉴스 & 이벤트
    newsEventTitle: '🎉 지금 열리는 시장 이벤트 · 축제',
    newsEventSub: '전국 전통시장 행사 안내',
    newsFeedTitle: '📸 실시간 #전통시장 뉴스 피드',
    adminModeBtn: '관리자 모드',
    adminModeOnBtn: '관리자 모드 ON',
    filterAll: '전체',
    filterVideo: '영상 🎬',
    filterPhoto: '사진 📷',
    sortPopular: '인기순',
    sortRecent: '최신순',
    viewMarketSm: '시장 보기',
    origPostBtn: '인스타그램 원본 ↗',
    hidePostBtn: '숨김',
    dows: ['일', '월', '화', '수', '목', '금', '토'],
    allMarketsTag: '#전통시장 전체',
    crewDefaultName: '나만의 시장 기록장',
    stampMapDescFn: (n) => `전국 17개 시·도 중 ${n}곳 방문 완료! 시·도를 누르면 해당 지역 상세 지도로 들어가요.`,
    stampDistrictDescFn: (s, v, t) => `${s} 방문지역 ${v} / ${t}곳 · 인증 성공 시 해당 시·군·구 칸에 사진이 채워집니다.`,
    expenseTotalFn: (cnt) => `이번 달 시장 지출 합계 (${cnt}건)`,
    calEmptyFn: (d) => `${d} : 기록된 시장 방문 내역이 없어요.`,
    searchResultFn: (q, tot, sub) => q
      ? `'${q}' 검색 결과 ${tot.toLocaleString()}곳${tot > 80 ? ' (상위 80곳 표시)' : ''}`
      : `${sub} 전통시장 ${tot.toLocaleString()}곳${tot > 80 ? ' (주요 80곳 표시)' : ''}`,
  },

  en: {
    brandTitle: 'Traditional Market Map',
    brandDesc: 'Explore Korea’s iconic traditional markets,\ndiscover hidden flavors and warm stories.',
    drawerSlogan: 'IEUM · Connecting People & Traditional Markets',
    drawerLangTitle: 'Language Settings',
    drawerMenuTitle: 'All Services',
    navHome: '🗺️ Market Map (Home)',
    navMerchant: '🧣 Meet the Merchants',
    navBts: '✨ BTS TEST (Best Market Quiz)',
    navStamp: '🚩 Stamp Book & My Market Log',
    navNews: '📸 Market News & Festivals',
    navSettings: '⚙️ Settings & Privacy Policy',

    searchPlaceholder: 'Search 1,403 markets or regions',
    featuredBadge: 'Top',
    emptySearch: 'No markets found. Try another name or region.',
    eventTitle: 'Market Events',
    eventSub: 'Festivals & events happening right now!',
    tabMerchant: 'Merchants',
    tabHome: 'Home',
    tabStamp: 'Stamp Book',

    featLabel: 'Highlights',
    addrLabel: 'Address',
    hoursLabel: 'Hours',
    closedLabel: 'Closed',
    foodLabel: 'Must-try Food',
    routeBtn: 'Directions',
    courseBtn: 'Course & Stamp',
    feedBtn: 'Market Feed',

    btsHeroTitle: 'Which Traditional Market &amp;<br/>Merchant Matches You Best?',
    btsHeroDesc: 'Take our 1-minute 9-question personality &amp; shopping quiz<br/>to find your soulmate market and merchant!',
    startBtsBtn: 'Start BTS Quiz',
    prevBtsBtn: 'View Past Result',
    merchantSecTitle: 'Heartwarming Stories of Star Merchants',
    merchantSecSub: 'Verified & Interviewed Merchants',
    allMerchantsBtn: 'All Featured Stalls (15)',
    viewOnMapBtn: 'View on Map',
    directRouteBtn: 'Directions',
    closeBtn: 'Close ✕',
    prevQBtn: '← Previous Question',
    btsResModalTitle: '🎉 My BTS Quiz Result',
    btsMatchBadge: 'Best Matched Market & Merchant',
    shareResBtn: 'Share Result',
    retryBtsBtn: 'Retake Quiz',

    stampHeaderTitle: 'Market Stamp Book',
    crewBtn: 'Together 👥',
    statStampsLabel: 'Stamped',
    statSidosLabel: 'Regions',
    statPhotosLabel: 'Photos',
    myMapTitle: 'My Market Map',
    saveShareBtn: 'Save SVG',
    openCheckinBtn: 'Verify Visit & Stamp (GPS · Photo)',
    backNationalBtn: '← Back to All Korea Map',
    courseSecTitle: 'Recommended Market Courses',
    albumSecTitle: 'Market Photo Album',
    addPhotoBtn: '+ Add Photo',
    recordSecTitle: 'Food & Shopping Log',
    addRecordBtn: '+ Add Log',
    recFoodLabel: 'Food Eaten',
    recGoodsLabel: 'Items Bought',
    recMerchantLabel: 'Merchants Met',
    expenseSecTitle: 'Market Expense Tracker',
    addExpenseBtn: '+ Add Expense',
    diarySecTitle: 'Market Diary',
    addDiaryBtn: '+ Write Diary',
    calSecTitle: 'Visit Calendar',
    delBtn: 'Delete',
    noRecordYet: 'No logs yet. Tap [+ Add] to record your visit!',

    newsEventTitle: '🎉 Ongoing Market Festivals & Events',
    newsEventSub: 'Nationwide Traditional Market Guide',
    newsFeedTitle: '📸 Live #TraditionalMarket Feed',
    adminModeBtn: 'Admin Mode',
    adminModeOnBtn: 'Admin ON',
    filterAll: 'All',
    filterVideo: 'Video 🎬',
    filterPhoto: 'Photo 📷',
    sortPopular: 'Popular',
    sortRecent: 'Recent',
    viewMarketSm: 'View Market',
    origPostBtn: 'Instagram ↗',
    hidePostBtn: 'Hide',
    dows: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    allMarketsTag: '#All Markets',
    crewDefaultName: 'My Market Log',
    stampMapDescFn: (n) => `${n} of 17 regions visited! Tap any region on the map to view district stamps.`,
    stampDistrictDescFn: (s, v, t) => `${s}: ${v} / ${t} districts stamped with your visit photos.`,
    expenseTotalFn: (cnt) => `Total Market Spending (${cnt} items)`,
    calEmptyFn: (d) => `${d} : No market visits recorded on this date.`,
    searchResultFn: (q, tot, sub) => q
      ? `${tot.toLocaleString()} results for "${q}"${tot > 80 ? ' (Top 80 shown)' : ''}`
      : `${sub} Markets: ${tot.toLocaleString()}${tot > 80 ? ' (Top 80 shown)' : ''}`,
  },

  ja: {
    brandTitle: '伝統市場マップ',
    brandDesc: '韓国の代表的な伝統市場を一目で、\n隠れた味と物語を見つけましょう。',
    drawerSlogan: 'イウム · 人と伝統市場をつなぐ',
    drawerLangTitle: '言語設定 (Language)',
    drawerMenuTitle: 'サービスメニュー',
    navHome: '🗺️ 伝統市場マップ (ホーム)',
    navMerchant: '🧣 代表商人の紹介',
    navBts: '✨ BTSテスト (市場相性診断)',
    navStamp: '🚩 スタンプ帳 · 私の市場記録',
    navNews: '📸 伝統ニュース · 市場イベント',
    navSettings: '⚙️ アプリ設定 · 個人情報保護方針',

    searchPlaceholder: '全国1,403の市場名・地域を検索',
    featuredBadge: '代表',
    emptySearch: '検索結果がありません。別の名前や地域でお試しください。',
    eventTitle: '市場イベント',
    eventSub: '開催中の伝統市場のお祭りとイベント！',
    tabMerchant: '商人紹介',
    tabHome: 'ホーム',
    tabStamp: 'スタンプ帳',

    featLabel: '特徴',
    addrLabel: '住所',
    hoursLabel: '営業時間',
    closedLabel: '定休日',
    foodLabel: '名物グルメ',
    routeBtn: 'ルート案内',
    courseBtn: 'おすすめコース・認証',
    feedBtn: '市場ニュース',

    btsHeroTitle: '私にぴったりの<br/>伝統市場＆商人は誰？',
    btsHeroDesc: '買い物の好みと性格タイプの6問でわかる<br/>私だけの市場＆名物商人マッチング診断 (約1分)',
    startBtsBtn: 'BTSテストを始める',
    prevBtsBtn: '前回の結果を見る',
    merchantSecTitle: '人情あふれる代表商人の物語',
    merchantSecSub: '肖像権・取材同意済みの商人',
    allMerchantsBtn: 'すべての代表店舗 (15店)',
    viewOnMapBtn: '地図で市場を見る',
    directRouteBtn: 'ルート案内',
    closeBtn: '閉じる ✕',
    prevQBtn: '← 前の質問へ',
    btsResModalTitle: '🎉 私のBTSテスト結果',
    btsMatchBadge: 'おすすめ市場＆商人',
    shareResBtn: '結果を共有',
    retryBtsBtn: 'もう一度診断する',

    stampHeaderTitle: '伝統市場スタンプ帳',
    crewBtn: '一緒に達成 👥',
    statStampsLabel: '認証市場',
    statSidosLabel: '訪問地域',
    statPhotosLabel: 'アルバム写真',
    myMapTitle: '私の市場マップ',
    saveShareBtn: '保存・共有',
    openCheckinBtn: '市場訪問を認証する (GPS・写真)',
    backNationalBtn: '← 全国マップに戻る',
    courseSecTitle: '市場別おすすめコース',
    albumSecTitle: '市場アルバム',
    addPhotoBtn: '+ 写真追加',
    recordSecTitle: 'グルメ・市場記録帳',
    addRecordBtn: '+ 記録追加',
    recFoodLabel: '食べた料理',
    recGoodsLabel: '買った物',
    recMerchantLabel: '出会った商人',
    expenseSecTitle: '市場家計簿',
    addExpenseBtn: '+ 支出追加',
    diarySecTitle: '市場日記帳',
    addDiaryBtn: '+ 日記を書く',
    calSecTitle: '訪問カレンダー',
    delBtn: '削除',
    noRecordYet: 'まだ記録がありません。[+ 追加]から残してみましょう！',

    newsEventTitle: '🎉 開催中の市場イベント・お祭り',
    newsEventSub: '全国の伝統市場イベント案内',
    newsFeedTitle: '📸 リアルタイム #伝統市場 フィード',
    adminModeBtn: '管理者モード',
    adminModeOnBtn: '管理者 ON',
    filterAll: '全体',
    filterVideo: '動画 🎬',
    filterPhoto: '写真 📷',
    sortPopular: '人気順',
    sortRecent: '新着順',
    viewMarketSm: '市場を見る',
    origPostBtn: 'Instagram ↗',
    hidePostBtn: '非表示',
    dows: ['日', '月', '火', '水', '木', '金', '土'],
    allMarketsTag: '#伝統市場すべて',
    crewDefaultName: '私の市場記録帳',
    stampMapDescFn: (n) => `全国17市・道のうち${n}ヶ所訪問完了！地域をタップすると詳細マップが見られます。`,
    stampDistrictDescFn: (s, v, t) => `${s}の訪問地域 ${v} / ${t}ヶ所 · 認証すると区画に写真が入ります。`,
    expenseTotalFn: (cnt) => `今月の市場支出合計 (${cnt}件)`,
    calEmptyFn: (d) => `${d} : 記録された市場訪問履歴がありません。`,
    searchResultFn: (q, tot, sub) => q
      ? `「${q}」の検索結果 ${tot.toLocaleString()}件${tot > 80 ? ' (上位80件表示)' : ''}`
      : `${sub}の伝統市場 ${tot.toLocaleString()}ヶ所${tot > 80 ? ' (主要80件表示)' : ''}`,
  },

  zh: {
    brandTitle: '传统市场地图',
    brandDesc: '一眼尽览韩国代表性传统市场，\n寻找隐藏的美味与温情故事。',
    drawerSlogan: '连心(IEUM) · 连接人与传统市场',
    drawerLangTitle: '多语言设置 (Language)',
    drawerMenuTitle: '全部服务菜单',
    navHome: '🗺️ 传统市场地图 (首页)',
    navMerchant: '🧣 代表商人介绍',
    navBts: '✨ BTS测试 (最佳市场匹配)',
    navStamp: '🚩 集章手账 · 我的市场记录',
    navNews: '📸 传统资讯 · 市场庆典',
    navSettings: '⚙️ 应用设置 · 隐私政策',

    searchPlaceholder: '搜索全国1,403个市场或地区',
    featuredBadge: '代表',
    emptySearch: '没有找到相关市场，请尝试其他名称或地区。',
    eventTitle: '市场活动',
    eventSub: '正在举办的传统市场庆典与活动！',
    tabMerchant: '商人介绍',
    tabHome: '首页',
    tabStamp: '集章手账',

    featLabel: '特色',
    addrLabel: '地址',
    hoursLabel: '营业时间',
    closedLabel: '休息日',
    foodLabel: '代表美食',
    routeBtn: '路线导航',
    courseBtn: '推荐路线·打卡',
    feedBtn: '查看动态',

    btsHeroTitle: '与我最合拍的<br/>传统市场 &amp; 商人是？',
    btsHeroDesc: '通过6道购物偏好与性格测试题，<br/>找到最适合你的传统市场与明星商人 (约1分钟)',
    startBtsBtn: '开始 BTS 测试',
    prevBtsBtn: '查看上次结果',
    merchantSecTitle: '充满人情味的代表商人故事',
    merchantSecSub: '已获肖像权与采访授权',
    allMerchantsBtn: '全部代表店铺 (15家)',
    viewOnMapBtn: '在地图中查看',
    directRouteBtn: '立即导航',
    closeBtn: '关闭 ✕',
    prevQBtn: '← 上一题',
    btsResModalTitle: '🎉 我的 BTS 测试结果',
    btsMatchBadge: '最佳推荐市场 & 商人',
    shareResBtn: '分享结果',
    retryBtsBtn: '重新测试',

    stampHeaderTitle: '传统市场集章手账',
    crewBtn: '结伴打卡 👥',
    statStampsLabel: '已认证市场',
    statSidosLabel: '到访市·道',
    statPhotosLabel: '相册照片',
    myMapTitle: '我的市场地图',
    saveShareBtn: '保存·分享',
    openCheckinBtn: '传统市场到访认证 (GPS·照片)',
    backNationalBtn: '← 返回全国地图',
    courseSecTitle: '各市场推荐路线',
    albumSecTitle: '市场相册',
    addPhotoBtn: '+ 添加照片',
    recordSecTitle: '美食 · 市场记录本',
    addRecordBtn: '+ 添加记录',
    recFoodLabel: '品尝美食',
    recGoodsLabel: '购买好物',
    recMerchantLabel: '遇见商人',
    expenseSecTitle: '市场记账本',
    addExpenseBtn: '+ 添加支出',
    diarySecTitle: '市场日记本',
    addDiaryBtn: '+ 写日记',
    calSecTitle: '到访日历',
    delBtn: '删除',
    noRecordYet: '还没有记录，点击 [+ 添加] 留下足迹吧！',

    newsEventTitle: '🎉 正在举办的市场庆典与活动',
    newsEventSub: '全国传统市场活动指南',
    newsFeedTitle: '📸 实时 #传统市场 资讯动态',
    adminModeBtn: '管理员模式',
    adminModeOnBtn: '管理员 ON',
    filterAll: '全部',
    filterVideo: '视频 🎬',
    filterPhoto: '照片 📷',
    sortPopular: '热门顺',
    sortRecent: '最新顺',
    viewMarketSm: '查看市场',
    origPostBtn: 'Instagram ↗',
    hidePostBtn: '隐藏',
    dows: ['日', '一', '二', '三', '四', '五', '六'],
    allMarketsTag: '#全部传统市场',
    crewDefaultName: '我的市场手账',
    stampMapDescFn: (n) => `全国17个市·道中已到访 ${n} 处！点击地图上的区域可查看详细打卡图。`,
    stampDistrictDescFn: (s, v, t) => `${s} 已打卡区域 ${v} / ${t} 处 · 认证成功后格子将填入您的照片。`,
    expenseTotalFn: (cnt) => `本月市场支出合计 (${cnt}笔)`,
    calEmptyFn: (d) => `${d} : 当天没有市场到访记录。`,
    searchResultFn: (q, tot, sub) => q
      ? `“${q}” 搜索结果 ${tot.toLocaleString()} 处${tot > 80 ? ' (显示前80处)' : ''}`
      : `${sub} 传统市场 ${tot.toLocaleString()} 处${tot > 80 ? ' (显示前80处)' : ''}`,
  },

  fr: {
    brandTitle: 'Carte des Marchés',
    brandDesc: 'Découvrez les marchés traditionnels de Corée,\nleurs saveurs cachées et leurs histoires.',
    drawerSlogan: 'IEUM · Relier les gens et les marchés',
    drawerLangTitle: 'Langue (Language)',
    drawerMenuTitle: 'Menu des services',
    navHome: '🗺️ Carte des marchés (Accueil)',
    navMerchant: '🧣 Portraits de marchands',
    navBts: '✨ BTS TEST (Quiz marché idéal)',
    navStamp: '🚩 Carnet de tampons & Journal',
    navNews: '📸 Actualités & Festivals',
    navSettings: '⚙️ Paramètres & Confidentialité',

    searchPlaceholder: 'Rechercher parmi 1 403 marchés',
    featuredBadge: 'Phare',
    emptySearch: 'Aucun résultat. Essayez un autre nom ou une autre région.',
    eventTitle: 'Événements',
    eventSub: 'Fêtes et festivals des marchés en cours !',
    tabMerchant: 'Marchands',
    tabHome: 'Accueil',
    tabStamp: 'Carnet',

    featLabel: 'Points forts',
    addrLabel: 'Adresse',
    hoursLabel: 'Horaires',
    closedLabel: 'Fermeture',
    foodLabel: 'Spécialités',
    routeBtn: 'Itinéraire',
    courseBtn: 'Parcours & Tampon',
    feedBtn: 'Voir les actus',

    btsHeroTitle: 'Quel marché traditionnel &amp;<br/>marchand vous correspond ?',
    btsHeroDesc: 'Répondez à 6 questions sur vos goûts et votre personnalité<br/>pour découvrir votre marché coréen idéal (1 min)',
    startBtsBtn: 'Commencer le Quiz BTS',
    prevBtsBtn: 'Résultat précédent',
    merchantSecTitle: 'Histoires chaleureuses de nos marchands',
    merchantSecSub: 'Marchands partenaires vérifiés',
    allMerchantsBtn: 'Toutes les boutiques (15)',
    viewOnMapBtn: 'Voir sur la carte',
    directRouteBtn: 'Itinéraire',
    closeBtn: 'Fermer ✕',
    prevQBtn: '← Question précédente',
    btsResModalTitle: '🎉 Mon résultat BTS TEST',
    btsMatchBadge: 'Marché & Marchand recommandés',
    shareResBtn: 'Partager',
    retryBtsBtn: 'Recommencer',

    stampHeaderTitle: 'Carnet des Marchés',
    crewBtn: 'En groupe 👥',
    statStampsLabel: 'Marchés',
    statSidosLabel: 'Régions',
    statPhotosLabel: 'Photos',
    myMapTitle: 'Ma Carte des Marchés',
    saveShareBtn: 'Enregistrer',
    openCheckinBtn: 'Valider ma visite (GPS · Photo)',
    backNationalBtn: '← Carte nationale',
    courseSecTitle: 'Parcours recommandés',
    albumSecTitle: 'Album photo',
    addPhotoBtn: '+ Photo',
    recordSecTitle: 'Carnet gourmand & achats',
    addRecordBtn: '+ Ajouter',
    recFoodLabel: 'Plats goûtés',
    recGoodsLabel: 'Achats',
    recMerchantLabel: 'Marchands',
    expenseSecTitle: 'Budget marché',
    addExpenseBtn: '+ Dépense',
    diarySecTitle: 'Journal de visite',
    addDiaryBtn: '+ Écrire',
    calSecTitle: 'Calendrier de visite',
    delBtn: 'Suppr.',
    noRecordYet: 'Aucun enregistrement. Cliquez sur [+ Ajouter] !',

    newsEventTitle: '🎉 Festivals & Événements en cours',
    newsEventSub: 'Guide des fêtes des marchés coréens',
    newsFeedTitle: '📸 Fil d’actualité #MarchéTraditionnel',
    adminModeBtn: 'Mode Admin',
    adminModeOnBtn: 'Admin ON',
    filterAll: 'Tout',
    filterVideo: 'Vidéo 🎬',
    filterPhoto: 'Photo 📷',
    sortPopular: 'Populaire',
    sortRecent: 'Récent',
    viewMarketSm: 'Voir marché',
    origPostBtn: 'Instagram ↗',
    hidePostBtn: 'Masquer',
    dows: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
    allMarketsTag: '#Tous les marchés',
    crewDefaultName: 'Mon Carnet de Marchés',
    stampMapDescFn: (n) => `${n} régions sur 17 visitées ! Touchez une région pour voir les détails.`,
    stampDistrictDescFn: (s, v, t) => `${s} : ${v} / ${t} districts validés avec vos photos.`,
    expenseTotalFn: (cnt) => `Dépenses totales (${cnt} achats)`,
    calEmptyFn: (d) => `${d} : Aucune visite enregistrée à cette date.`,
    searchResultFn: (q, tot, sub) => q
      ? `${tot.toLocaleString()} résultats pour « ${q} »${tot > 80 ? ' (Top 80)' : ''}`
      : `Marchés (${sub}) : ${tot.toLocaleString()}${tot > 80 ? ' (Top 80)' : ''}`,
  },

  es: {
    brandTitle: 'Mapa de Mercados',
    brandDesc: 'Explora los mercados tradicionales de Corea,\ndescubre sabores ocultos e historias cálidas.',
    drawerSlogan: 'IEUM · Conectando personas y mercados',
    drawerLangTitle: 'Idioma (Language)',
    drawerMenuTitle: 'Menú de servicios',
    navHome: '🗺️ Mapa de mercados (Inicio)',
    navMerchant: '🧣 Historias de comerciantes',
    navBts: '✨ BTS TEST (Test de mercado ideal)',
    navStamp: '🚩 Pasaporte de sellos y Diario',
    navNews: '📸 Noticias y Festivales',
    navSettings: '⚙️ Ajustes y Privacidad',

    searchPlaceholder: 'Buscar entre 1.403 mercados o regiones',
    featuredBadge: 'Destacado',
    emptySearch: 'Sin resultados. Prueba con otro nombre o región.',
    eventTitle: 'Eventos del Mercado',
    eventSub: '¡Fiestas y festivales en curso!',
    tabMerchant: 'Comerciantes',
    tabHome: 'Inicio',
    tabStamp: 'Pasaporte',

    featLabel: 'Destacados',
    addrLabel: 'Dirección',
    hoursLabel: 'Horario',
    closedLabel: 'Cerrado',
    foodLabel: 'Comida típica',
    routeBtn: 'Cómo llegar',
    courseBtn: 'Ruta y Sello',
    feedBtn: 'Ver noticias',

    btsHeroTitle: '¿Qué mercado tradicional y<br/>comerciante encaja contigo?',
    btsHeroDesc: 'Responde 6 preguntas sobre tus gustos y personalidad<br/>para descubrir tu mercado coreano ideal (1 min)',
    startBtsBtn: 'Iniciar Test BTS',
    prevBtsBtn: 'Ver resultado anterior',
    merchantSecTitle: 'Historias entrañables de comerciantes',
    merchantSecSub: 'Comerciantes entrevistados con autorización',
    allMerchantsBtn: 'Todas las tiendas (15)',
    viewOnMapBtn: 'Ver en el mapa',
    directRouteBtn: 'Cómo llegar',
    closeBtn: 'Cerrar ✕',
    prevQBtn: '← Pregunta anterior',
    btsResModalTitle: '🎉 Mi resultado BTS TEST',
    btsMatchBadge: 'Mercado y Comerciante recomendados',
    shareResBtn: 'Compartir',
    retryBtsBtn: 'Repetir test',

    stampHeaderTitle: 'Pasaporte de Mercados',
    crewBtn: 'En grupo 👥',
    statStampsLabel: 'Mercados',
    statSidosLabel: 'Regiones',
    statPhotosLabel: 'Fotos',
    myMapTitle: 'Mi Mapa de Mercados',
    saveShareBtn: 'Guardar',
    openCheckinBtn: 'Certificar visita (GPS · Foto)',
    backNationalBtn: '← Mapa nacional',
    courseSecTitle: 'Rutas recomendadas',
    albumSecTitle: 'Álbum de fotos',
    addPhotoBtn: '+ Foto',
    recordSecTitle: 'Registro gastronómico y compras',
    addRecordBtn: '+ Añadir',
    recFoodLabel: 'Comida probada',
    recGoodsLabel: 'Compras',
    recMerchantLabel: 'Comerciantes',
    expenseSecTitle: 'Gastos en mercados',
    addExpenseBtn: '+ Gasto',
    diarySecTitle: 'Diario de visitas',
    addDiaryBtn: '+ Escribir',
    calSecTitle: 'Calendario de visitas',
    delBtn: 'Borrar',
    noRecordYet: 'Aún no hay registros. ¡Pulsa [+ Añadir]!',

    newsEventTitle: '🎉 Festivales y Eventos en curso',
    newsEventSub: 'Guía de fiestas en mercados tradicionales',
    newsFeedTitle: '📸 Noticias en vivo #MercadoTradicional',
    adminModeBtn: 'Modo Admin',
    adminModeOnBtn: 'Admin ON',
    filterAll: 'Todo',
    filterVideo: 'Video 🎬',
    filterPhoto: 'Foto 📷',
    sortPopular: 'Populares',
    sortRecent: 'Recientes',
    viewMarketSm: 'Ver mercado',
    origPostBtn: 'Instagram ↗',
    hidePostBtn: 'Ocultar',
    dows: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
    allMarketsTag: '#Todos los mercados',
    crewDefaultName: 'Mi Diario de Mercados',
    stampMapDescFn: (n) => `¡${n} de 17 regiones visitadas! Toca una región para ver el detalle.`,
    stampDistrictDescFn: (s, v, t) => `${s}: ${v} / ${t} distritos sellados con tus fotos.`,
    expenseTotalFn: (cnt) => `Gasto total en mercados (${cnt})`,
    calEmptyFn: (d) => `${d} : Sin visitas registradas en esta fecha.`,
    searchResultFn: (q, tot, sub) => q
      ? `${tot.toLocaleString()} resultados para "${q}"${tot > 80 ? ' (Top 80)' : ''}`
      : `Mercados (${sub}): ${tot.toLocaleString()}${tot > 80 ? ' (Top 80)' : ''}`,
  },
};

/* ---------- 대표 점포 15곳 다국어 데이터 (리빙랩최종자료조사.pdf 기준) ---------- */
window.IEUM_MERCHANTS_I18N = {
  "mer_namdaemun": {
    "en": {
      "marketName": "Namdaemun Market",
      "name": "Hanyangsa",
      "nickname": "Scarf Uncle",
      "storeName": "",
      "career": "10+ yrs exp.",
      "specialty": "6-for-10,000 KRW Scarves · Handkerchiefs · Goods",
      "quote": "\"Don’t spend your money. Just take good energy with you.\"",
      "story": "The owner of 'Hanyangsa' at Namdaemun Market. He went viral on social media for his reverse-psychology banter telling customers not to buy anything, drawing visitors from across Korea and abroad. A warm-hearted merchant who says he simply loves chatting and joking with visitors more than selling goods.",
      "tags": [
        "#ScarfUncle",
        "#Hanyangsa",
        "#NamdaemunMarket",
        "#WarmHospitality"
      ]
    },
    "ja": {
      "marketName": "南大門市場",
      "name": "漢陽社",
      "nickname": "スカーフのおじさん",
      "storeName": "",
      "career": "10年以上の経歴",
      "specialty": "6枚1万ウォンのスカーフ・ハンカチ・雑貨",
      "quote": "「お金は使わなくていい。元気だけもらっていきな。」",
      "story": "南大門市場の雑貨店「漢陽社」の店主。お客さんに「物は買うな」と引き止めるユーモアあふれる逆転のトークでSNSで大反響を呼び、今では全国や海外からも訪れる名物となっています。「物を売るよりお客さんとおしゃべりして冗談を言うのが好き」と語る、温かい人情味あふれる商人です。",
      "tags": [
        "#スカーフおじさん",
        "#漢陽社",
        "#南大門市場",
        "#温かい人情"
      ]
    },
    "zh": {
      "marketName": "南大门市场",
      "name": "汉阳社",
      "nickname": "围巾大叔",
      "storeName": "",
      "career": "10年以上经验",
      "specialty": "6条1万韩元围巾·手帕·杂货",
      "quote": "“不用花钱，带着好心情走就好。”",
      "story": "南大门市场杂货铺“汉阳社”的老板。他以“反向劝顾客别买东西”的幽默话术在社交平台上走红，如今不仅吸引了全韩国各地的游客，甚至还有海外游客专程前来拜访。正如他自己所说：“比起卖货，我更喜欢和大家聊天开玩笑”，是一位充满温情人情味的传统商人。",
      "tags": [
        "#围巾大叔",
        "#汉阳社",
        "#南大门市场",
        "#市井温情"
      ]
    },
    "fr": {
      "marketName": "Marché de Namdaemun",
      "name": "Hanyangsa",
      "nickname": "Tonton Foulard",
      "storeName": "",
      "career": "Plus de 10 ans de métier",
      "specialty": "6 foulards pour 10 000 KRW · Mouchoirs · Bazar",
      "quote": "« Ne dépensez pas votre argent. Repartez juste avec de bonnes ondes. »",
      "story": "Propriétaire de la boutique d'articles variés 'Hanyangsa' au marché de Namdaemun. Devenu viral sur les réseaux sociaux grâce à son humour décalé disant aux clients de ne rien acheter, il attire aujourd'hui des visiteurs de toute la Corée et du monde entier. Un commerçant au grand cœur qui dit préférer rire et bavarder avec les gens plutôt que vendre.",
      "tags": [
        "#TontonFoulard",
        "#Hanyangsa",
        "#MarcheNamdaemun",
        "#ChaleurHumaine"
      ]
    },
    "es": {
      "marketName": "Mercado de Namdaemun",
      "name": "Hanyangsa",
      "nickname": "El Tío de los Pañuelos",
      "storeName": "",
      "career": "Más de 10 años de oficio",
      "specialty": "6 pañuelos por 10.000 KRW · Pañuelos de mano · Artículos varios",
      "quote": "«No gastes tu dinero. Llévate solo buena energía.»",
      "story": "Dueño de la tienda de variedades 'Hanyangsa' en el mercado de Namdaemun. Se hizo viral en redes sociales por su divertido sentido del humor aconsejando a los clientes que no comprasen nada, atrayendo hoy a visitantes de toda Corea y del extranjero. Un comerciante entrañable que confiesa disfrutar más charlando y bromeando con la gente que vendiendo productos.",
      "tags": [
        "#TioDeLosPanuelos",
        "#Hanyangsa",
        "#MercadoNamdaemun",
        "#CalidezHumana"
      ]
    }
  },
  "mer_gwangjang": {
    "en": {
      "marketName": "Gwangjang Market",
      "name": "Sunhee’s Bindaetteok · Yukhoe Sisters · Twisted Donut",
      "nickname": "Gwangjang Top 3 Iconic Stalls",
      "storeName": "Sunhee’s Bindaetteok · Yukhoe Jamaejip",
      "career": "100-Yr Market · 40-Yr Stall",
      "specialty": "Mung Bean Pancake · Meat Fritters · Beef Tartare · Glutinous Twisted Donut",
      "quote": "“From savory Bindaetteok to fresh Yukhoe, taste the true charm of a traditional market.”",
      "story": "Over 100 years of history famous for food alleys and Hanbok fabric. Home to Sunhee’s Bindaetteok (08:00~23:30 year-round), 40-year-old Yukhoe Sisters (beef tartare & beef radish soup across 3 branches), and the North Gate 2 Glutinous Rice Twisted Donut stall.",
      "tags": [
        "#SunheeBindaetteok",
        "#YukhoeSisters",
        "#TwistedDonut",
        "#100YearHistory"
      ]
    },
    "ja": {
      "marketName": "広蔵市場",
      "name": "スニネ・ピンデトック · ユッケチャメチッ · クァベギ",
      "nickname": "広蔵市場3大名物屋台",
      "storeName": "スニネ・ピンデトック · ユッケチャメチッ",
      "career": "100年の伝統市場 · 40年の老舗",
      "specialty": "緑豆ピンデトック · コギワンジャ · 韓牛ユッケ · もち米クァベギ",
      "quote": "「香ばしいピンデトックから新鮮なユッケまで、伝統市場の本当の魅力を味わってください。」",
      "story": "100年以上の歴史を誇る名物グルメ通りと生地・韓服の聖地。緑豆ピンデトックと肉団子で有名な「スニネ・ピンデトック」（08:00~23:30年中無休）、牛肉大根スープと味わう40年伝統の「ユッケチャメチッ」、北2門で行列ができる「もち米クァベギ」が代表的な名店です。",
      "tags": [
        "#スニネピンデトック",
        "#ユッケチャメチッ",
        "#もち米クァベギ",
        "#100年の伝統"
      ]
    },
    "zh": {
      "marketName": "广藏市场",
      "name": "顺姬家绿豆煎饼 · 肉脍姐妹家 · 糯米麻花",
      "nickname": "广藏市场三大招牌美食",
      "storeName": "顺姬家绿豆煎饼 · 肉脍姐妹家",
      "career": "百年传统市场 · 40年老字号",
      "specialty": "绿豆煎饼 · 肉丸子 · 韩牛生牛肉 · 糯米麻花",
      "quote": "“从香酥绿豆煎饼到鲜美生牛肉，品尝传统市场的真正魅力。”",
      "story": "拥有百年以上历史的美食街与韩服面料名所。汇聚了以香脆绿豆煎饼闻名的“顺姬家绿豆煎饼”（08:00~23:30全年无休）、附赠牛肉萝卜汤且传承40年的“肉脍姐妹家”（生牛肉），以及北2门排队长龙的“广藏市场糯米麻花”等代表性老字号。",
      "tags": [
        "#顺姬家绿豆煎饼",
        "#肉脍姐妹家",
        "#糯米麻花",
        "#百年老街"
      ]
    },
    "fr": {
      "marketName": "Marché de Gwangjang",
      "name": "Sunhee Bindaetteok · Sœurs Yukhoe · Beignets Torsadés",
      "nickname": "Le trio incontournable de Gwangjang",
      "storeName": "Sunhee Bindaetteok · Yukhoe Jamaejip",
      "career": "Marché centenaire · Étal de 40 ans",
      "specialty": "Galette de haricots mungo · Boulettes de viande · Tartare de bœuf · Beignet torsadé",
      "quote": "« De la galette croustillante au tartare de bœuf frais, découvrez l’âme d’un marché coréen. »",
      "story": "Plus de 100 ans d'histoire réputée pour ses allées gourmandes et ses tissus traditionnels. On y trouve le célèbre Sunhee's Bindaetteok (08h00~23h30 toute l'année), la maison quarantenaire Yukhoe Jamaejip (tartare de bœuf et soupe au radis sur 3 succursales), et l'étal de beignets torsadés à la farine de riz gluant à la porte Nord 2.",
      "tags": [
        "#SunheeBindaetteok",
        "#SoeursYukhoe",
        "#BeignetsTorsades",
        "#MarcheCentenaire"
      ]
    },
    "es": {
      "marketName": "Mercado de Gwangjang",
      "name": "Bindaetteok de Sunhee · Hermanas Yukhoe · Lazo Frito",
      "nickname": "Los 3 puestos legendarios de Gwangjang",
      "storeName": "Sunhee Bindaetteok · Yukhoe Jamaejip",
      "career": "Mercado centenario · 40 años de tradición",
      "specialty": "Tortita de judía mungo · Albóndigas de carne · Tartar de ternera · Lazo frito de arroz glutinoso",
      "quote": "«Desde sabrosas tortitas Bindaetteok hasta tartar fresco Yukhoe, vive el auténtico sabor tradicional.»",
      "story": "Más de un siglo de historia famoso por sus callejones gastronómicos y tiendas de hanbok. Destaca Sunhee's Bindaetteok (08:00~23:30 abierto todo el año), la legendaria casa Yukhoe Jamaejip de 40 años (tartar de ternera con caldo de rábano) y el concurrido puesto de lazos fritos de arroz glutinoso en la puerta Norte 2.",
      "tags": [
        "#BindaetteokSunhee",
        "#HermanasYukhoe",
        "#LazosFritos",
        "#MercadoCentenario"
      ]
    }
  },
  "mer_bupyeong": {
    "en": {
      "marketName": "Bupyeong Kkangtong Market",
      "name": "Lee-gane Tteokbokki · Kkui-Kkui Dried Seafood",
      "nickname": "Radish-Broth Tteokbokki & Night Market",
      "storeName": "Lee-gane Tteokbokki · Kkui-Kkui Seafood",
      "career": "Korea’s 1st Night Market",
      "specialty": "Radish-Broth Spicy Rice Cake · Flame-Grilled Octopus · Yubu Pouch",
      "quote": "“Busan’s signature market that is even more exciting at night than by day!”",
      "story": "The first traditional market in Korea to open a permanent night market (19:30~24:00 daily). Featured stalls include Lee-gane Tteokbokki (simmered in pure radish juice, featured on Baek Jong-won’s Top 3 Chef King) and Kkui-Kkui Dried Seafood (flame-grilled octopus legs).",
      "tags": [
        "#LeeGaneTteokbokki",
        "#NightMarket",
        "#BusanFishCake",
        "#YubuPouch"
      ]
    },
    "ja": {
      "marketName": "富平カントン市場",
      "name": "イガネ・トッポッキ · クイクイ乾物総販",
      "nickname": "大根だしのトッポッキ＆夜市場",
      "storeName": "イガネ・トッポッキ · クイクイ乾物",
      "career": "韓国初の常設夜市場",
      "specialty": "大根だし釜トッポッキ · タコ足直火焼き · 油揚げもち巾着",
      "quote": "「昼よりも夜がもっと楽しい釜山の代表市場！」",
      "story": "韓国の伝統市場で初めて常設夜市場（毎日19:30~24:00）を開設した名所。「ペク・ジョンウォンの三大天王」で絶賛された水を一切使わず大根の水分だけで煮込む「イガネ・トッポッキ」や、タコ足直火焼きで有名な「クイクイ乾物総販」が代表的です。",
      "tags": [
        "#イガネトッポッキ",
        "#カントン夜市場",
        "#釜山おでん",
        "#油揚げ巾着"
      ]
    },
    "zh": {
      "marketName": "富平罐头市场",
      "name": "李家辣炒年糕 · 烤烤干货总贩",
      "nickname": "白钟元三大天王萝卜汁年糕 & 夜市",
      "storeName": "李家年糕 · 烤烤干货",
      "career": "韩国首个常设夜市",
      "specialty": "纯萝卜汁铁锅炒年糕 · 明火烤八爪鱼足 · 豆腐福袋",
      "quote": "“越夜越精彩的釜山代表性传统市场！”",
      "story": "韩国首个开设常设夜市（每天19:30~24:00）的传统市场。招牌包括曾获《白钟元的三大天王》推荐、不加一滴水纯靠萝卜原汁熬煮的“李家炒年糕”，以及以现烤大章鱼足和美味海产干货闻名的“烤烤干货总贩”。",
      "tags": [
        "#李家辣炒年糕",
        "#富平夜市",
        "#釜山鱼糕",
        "#豆腐福袋"
      ]
    },
    "fr": {
      "marketName": "Marché Bupyeong Kkangtong",
      "name": "Lee-gane Tteokbokki · Fruits de mer séchés Kkui-Kkui",
      "nickname": "Tteokbokki au jus de radis & Marché de nuit",
      "storeName": "Lee-gane Tteokbokki · Kkui-Kkui",
      "career": "1er marché de nuit permanent de Corée",
      "specialty": "Tteokbokki mijoté au jus de radis · Tentacules de poulpe grillées · Bourses de tofu",
      "quote": "« Le marché incontournable de Busan, encore plus vivant la nuit que le jour ! »",
      "story": "Premier marché traditionnel de Corée à avoir inauguré un marché nocturne permanent (19h30~24h00). Célèbre pour Lee-gane Tteokbokki (mijoté uniquement dans le jus de radis, vu dans l'émission Top 3 Chef King) et Kkui-Kkui (brochettes de poulpe grillées à la flamme).",
      "tags": [
        "#LeeGaneTteokbokki",
        "#MarcheDeNuit",
        "#BupyeongBusan",
        "#Gourmandise"
      ]
    },
    "es": {
      "marketName": "Mercado Bupyeong Kkangtong",
      "name": "Lee-gane Tteokbokki · Pescados Secos Kkui-Kkui",
      "nickname": "Tteokbokki con caldo de rábano y mercado nocturno",
      "storeName": "Lee-gane Tteokbokki · Kkui-Kkui",
      "career": "1.er mercado nocturno permanente de Corea",
      "specialty": "Tteokbokki cocinado en caldo de rábano · Pulpo a la brasa · Saquitos de tofu",
      "quote": "«¡El mercado insignia de Busan que resulta aún más emocionante de noche que de día!»",
      "story": "El primer mercado tradicional de Corea en albergar un mercado nocturno diario (19:30~24:00). Conocido por Lee-gane Tteokbokki (cocinado en jugo puro de rábano, premiado en televisión nacional) y Kkui-Kkui (patas de pulpo recién asadas al fuego).",
      "tags": [
        "#LeeGaneTteokbokki",
        "#MercadoNocturno",
        "#BupyeongBusan",
        "#PulpitoAsado"
      ]
    }
  },
  "mer_sinpo": {
    "en": {
      "marketName": "Sinpo International Market",
      "name": "Original Sinpo Dakgangjeong · Sandong Mandu",
      "nickname": "Incheon’s Iconic Crispy Chicken & Hollow Bread",
      "storeName": "Original Sinpo Dakgangjeong · Sandong Mandu",
      "career": "40+ Yrs Tradition",
      "specialty": "Sinpo Sweet Crispy Chicken · Chinese Dumplings · Gonggal Bread",
      "quote": "“From crispy Dakgangjeong to sweet Gonggal bread, taste the flavors of Incheon.”",
      "story": "Incheon’s first modern permanent market with over 100 years of history. Famous for Original Sinpo Dakgangjeong (generous portions serving 4) and Sandong Mandu & Sinpo Gonggal Bread (40+ years of handmade Chinese dumplings and hollow sugar bread).",
      "tags": [
        "#SinpoDakgangjeong",
        "#SandongMandu",
        "#GonggalBread",
        "#IncheonTaste"
      ]
    },
    "ja": {
      "marketName": "新浦国際市場",
      "name": "元祖新浦タッカンジョン · 山東餃子 · コンガルパン",
      "nickname": "仁川100年近代市場のタッカンジョンと名物パン",
      "storeName": "元祖新浦タッカンジョン · 山東餃子",
      "career": "40年以上の伝統老舗",
      "specialty": "元祖新浦タッカンジョン · 中華山東餃子 · 手作りコンガルパン",
      "quote": "「サクサクのタッカンジョンから甘いコンガルパンまで、仁川の味をご体験ください。」",
      "story": "100年以上の歴史を誇る仁川初の近代常設市場。大サイズ1つで4人が満腹になるほどボリューム満点の行列店「元祖新浦タッカンジョン」や、40年以上にわたり手包みの中華餃子と空洞の甘いコンガルパンを焼き続ける「山東餃子」が代表的です。",
      "tags": [
        "#新浦タッカンジョン",
        "#山東餃子",
        "#コンガルパン",
        "#仁川近代市場"
      ]
    },
    "zh": {
      "marketName": "新浦国际市场",
      "name": "元祖新浦甜辣炸鸡 · 山东馒头饺子 · 恐龙蛋空心饼",
      "nickname": "仁川百年近代市场的炸鸡块与手工空心烧饼",
      "storeName": "元祖新浦炸鸡块 · 山东饺子",
      "career": "40年以上传统老字号",
      "specialty": "元祖新浦炸鸡块 · 中华山东水饺 · 手工恐龙蛋空心饼",
      "quote": "“从酥脆甜辣的炸鸡块到香甜空心饼，体验仁川的地道风味。”",
      "story": "拥有百年以上历史的仁川首座近代常设集市。代表店铺包括份量充足、4人吃一大份的大排长龙名店“元祖新浦甜辣炸鸡”，以及40多年来手工现包水饺、现烤空心烧饼（每人限购2个）的“山东饺子”。",
      "tags": [
        "#新浦炸鸡块",
        "#山东水饺",
        "#恐龙蛋空心饼",
        "#仁川百年市场"
      ]
    },
    "fr": {
      "marketName": "Marché international de Sinpo",
      "name": "Original Sinpo Dakgangjeong · Sandong Mandu",
      "nickname": "Poulet croustillant et pain creux d’Incheon",
      "storeName": "Original Sinpo Dakgangjeong · Sandong Mandu",
      "career": "Plus de 40 ans de tradition",
      "specialty": "Poulet frit caramélisé Dakgangjeong · Raviolis chinois · Pain creux Gonggalppang",
      "quote": "« Du poulet croustillant au pain creux sucré, goûtez aux saveurs historiques d’Incheon. »",
      "story": "Premier marché moderne permanent d'Incheon avec plus de 100 ans d'histoire. Réputé pour l'Original Sinpo Dakgangjeong (portions généreuses pour 4 personnes avec file d'attente) et Sandong Mandu (plus de 40 ans de raviolis chinois artisanaux et pain creux au sucre).",
      "tags": [
        "#SinpoDakgangjeong",
        "#SandongMandu",
        "#Gonggalppang",
        "#IncheonGourmand"
      ]
    },
    "es": {
      "marketName": "Mercado Internacional de Sinpo",
      "name": "Sinpo Dakgangjeong Original · Sandong Mandu",
      "nickname": "El icónico pollo crujiente y pan hueco de Incheon",
      "storeName": "Sinpo Dakgangjeong Original · Sandong Mandu",
      "career": "Más de 40 años de tradición",
      "specialty": "Pollo frito glaseado Dakgangjeong · Empanadillas chinas · Pan hueco Gonggalppang",
      "quote": "«Desde el crujiente Dakgangjeong hasta el dulce pan Gonggal, saborea la historia de Incheon.»",
      "story": "El primer mercado moderno de Incheon con más de un siglo de historia. Célebre por el Original Sinpo Dakgangjeong (enormes raciones para compartir entre 4) y Sandong Mandu (más de 40 años elaborando empanadillas artesanales y panes huecos azucarados).",
      "tags": [
        "#SinpoDakgangjeong",
        "#SandongMandu",
        "#PanGonggal",
        "#SaborIncheon"
      ]
    }
  },
  "mer_sokcho": {
    "en": {
      "marketName": "Sokcho Tourist & Fishery Market",
      "name": "Manseok Dakgangjeong · Sokcho Salted Seafood Alley",
      "nickname": "40-Yr Crispy Chicken & East Sea Jeotgal",
      "storeName": "Manseok Dakgangjeong · Hwangbuja Jeotgal",
      "career": "40-Yr Legacy · K-Market",
      "specialty": "Manseok Crispy Chicken · Flounder Sikhae · Squid Sundae",
      "quote": "“Enjoy the freshness of the East Sea and Sokcho’s signature delicacies!”",
      "story": "Selected as a K-Tourism Market with over 130 seafood stalls. Home to 40-year-old Manseok Dakgangjeong (crispy and tender even when cold, 10:00~20:00) and famous salted seafood stalls (Hwangbuja, Sokcho Cheonha, Kwongane Jeotgal) offering free tastings of flounder sikhae.",
      "tags": [
        "#ManseokDakgangjeong",
        "#SokchoJeotgal",
        "#SquidSundae",
        "#KTourismMarket"
      ]
    },
    "ja": {
      "marketName": "束草観光水産市場",
      "name": "万石タッカンジョン · 束草塩辛通り",
      "nickname": "40年のタッカンジョンと東海の特産塩辛",
      "storeName": "万石タッカンジョン · 黄富子塩辛",
      "career": "40年の伝統 · K-観光マーケット",
      "specialty": "万石タッカンジョン · カレイのシッケ · イカスンデ",
      "quote": "「東海の新鮮さと束草自慢の名物グルメをご堪能ください！」",
      "story": "130軒以上の鮮魚店が並ぶK-観光マーケット選定市場。冷めてもサクサクで柔らかい40年伝統の「万石タッカンジョン」（10:00~20:00）や、名物カレイのシッケなどを試食できる塩辛通り（黄富子塩辛、束草天下など）が有名です。",
      "tags": [
        "#万石タッカンジョン",
        "#束草塩辛",
        "#イカスンデ",
        "#K観光マーケット"
      ]
    },
    "zh": {
      "marketName": "束草观光水产市场",
      "name": "万石炸鸡块 · 束草海鲜酱特产街",
      "nickname": "40年传统炸鸡块与东海特色腌海鲜",
      "storeName": "万石炸鸡块 · 黄富子海鲜酱",
      "career": "40年传统 · 韩国K-观光市场",
      "specialty": "万石甜辣炸鸡块 · 鲽鱼食酰 · 鱿鱼米肠",
      "quote": "“品尝东海的鲜美海味与束草的招牌地道美食！”",
      "story": "汇集130多家海鲜摊位并入选韩国K-观光市场的代表性市场。以放凉后依然酥脆爽口的40年老字号“万石炸鸡块”，以及提供免费品尝鲽鱼酱菜的海鲜酱特色街（黄富子、束草天下等）而闻名遐迩。",
      "tags": [
        "#万石炸鸡块",
        "#束草腌海鲜",
        "#鱿鱼米肠",
        "#东海海味"
      ]
    },
    "fr": {
      "marketName": "Marché touristique & halieutique de Sokcho",
      "name": "Manseok Dakgangjeong · Allée des poissons salés de Sokcho",
      "nickname": "40 ans de poulet croustillant et jeotgal de la mer de l'Est",
      "storeName": "Manseok Dakgangjeong · Hwangbuja Jeotgal",
      "career": "40 ans d'histoire · Marché K-Tourisme",
      "specialty": "Poulet frit Manseok · Sikhae de flet · Sundae d'encornet farci",
      "quote": "« Profitez de la fraîcheur de la mer de l'Est et des spécialités emblématiques de Sokcho ! »",
      "story": "Sélectionné comme marché touristique d'excellence avec plus de 130 étals de poissons. Connu pour Manseok Dakgangjeong (délicieusement croustillant même froid) et ses étals de fruits de mer fermentés et salés (Hwangbuja) avec dégustations de sikhae de flet.",
      "tags": [
        "#ManseokDakgangjeong",
        "#JeotgalSokcho",
        "#SundaeEncornet",
        "#MerDeLEst"
      ]
    },
    "es": {
      "marketName": "Mercado Turístico y Pesquero de Sokcho",
      "name": "Manseok Dakgangjeong · Callejón de salazones de Sokcho",
      "nickname": "40 años de pollo crujiente y mariscos curados del Mar del Este",
      "storeName": "Manseok Dakgangjeong · Hwangbuja Jeotgal",
      "career": "40 años de solera · Mercado K-Tourism",
      "specialty": "Pollo crujiente Manseok · Sikhae de lenguado · Calamar relleno Sundae",
      "quote": "«¡Disfruta de la frescura del Mar del Este y de las delicias más famosas de Sokcho!»",
      "story": "Elegido mercado K-Tourism con más de 130 puestos pesqueros. Famoso por Manseok Dakgangjeong (tierno y crujiente incluso en frío) y los reconocidos puestos de salazones y mariscos marinados Jeotgal (Hwangbuja).",
      "tags": [
        "#ManseokDakgangjeong",
        "#JeotgalSokcho",
        "#CalamarSundae",
        "#PescadoFresco"
      ]
    }
  },
  "mer_gangneung": {
    "en": {
      "marketName": "Gangneung Jungang Market",
      "name": "Beni Dakgangjeong · Yeongmine & Jinbujip Pancakes",
      "nickname": "50-Yr Chicken & Gangneung Top 10 Potato Pancake",
      "storeName": "Beni Dakgangjeong · Yeongmine Buchim",
      "career": "50-Yr Tradition",
      "specialty": "Chicken & Shrimp Gangjeong · Potato Pancake · Buckwheat Crepe",
      "quote": "“From crispy snacks to Gangwon local cuisine, start your gourmet trip here.”",
      "story": "Blending local life and tourist street food, featuring Beni Dakgangjeong (formerly Geumseong Chicken, 50 years of chicken and shrimp gangjeong) and the savory pancake alley (Yeongmine, Jinbujip, Samcheokjip) serving Gangneung’s Top-10 Potato Pancakes and buckwheat crepes.",
      "tags": [
        "#BeniDakgangjeong",
        "#PotatoPancake",
        "#FishCakeCroquette",
        "#GangneungTaste"
      ]
    },
    "ja": {
      "marketName": "江陵中央市場",
      "name": "ベニ・タッカンジョン · ヨンミ家チヂミ",
      "nickname": "50年のタッカンジョンと江陵トップ10のジャガイモチヂミ",
      "storeName": "ベニ・タッカンジョン · ヨンミ家チヂミ",
      "career": "50年の伝統",
      "specialty": "鶏＆エビタッカンジョン · ジャガイモチヂミ · 蕎麦クレープ",
      "quote": "「香ばしいおやつから江原道の郷土料理まで、グルメ旅の始まり。」",
      "story": "地元の暮らしと観光グルメが融合した人気市場。旧金星タッカンジョンから50年続く「ベニ・タッカンジョン」や、江陵トップ10グルメに選ばれた注文後すりおろす100%ジャガイモチヂミや蕎麦巻きを提供するチヂミ横丁（ヨンミ家、珍富家など）が有名です。",
      "tags": [
        "#ベニタッカンジョン",
        "#ジャガイモチヂミ",
        "#オデンコロッケ",
        "#江陵グルメ"
      ]
    },
    "zh": {
      "marketName": "江陵中央市场",
      "name": "培尼炸鸡块 · 英美家煎饼",
      "nickname": "50年传统炸鸡与江陵十佳土豆煎饼",
      "storeName": "培尼炸鸡块 · 英美家煎饼",
      "career": "50年传统",
      "specialty": "鸡肉与鲜虾炸鸡块 · 纯土豆煎饼 · 荞麦煎饼卷",
      "quote": "“从可口特色小吃到江原道乡土风味，开启美食之旅。”",
      "story": "融合了当地市民烟火气与游客观光美食的必游集市。包含前身为金星炸鸡、传承50年的“培尼炸鸡块”（鸡肉与鲜虾口味），以及现磨纯土豆煎饼和荞麦饼卷飘香的煎饼街（英美家、珍富家）。",
      "tags": [
        "#培尼炸鸡块",
        "#江陵土豆煎饼",
        "#鱼糕可乐饼",
        "#江陵风味"
      ]
    },
    "fr": {
      "marketName": "Marché Jungang de Gangneung",
      "name": "Beni Dakgangjeong · Galettes de Yeongmine",
      "nickname": "50 ans de poulet croustillant et galette de pomme de terre",
      "storeName": "Beni Dakgangjeong · Yeongmine Buchim",
      "career": "50 ans de tradition",
      "specialty": "Dakgangjeong poulet & crevettes · Galette de pomme de terre · Crêpe de sarrasin",
      "quote": "« Des snacks croustillants à la cuisine de montagne du Gangwon, votre voyage gourmand commence ici. »",
      "story": "Lieu emblématique mêlant vie locale et cuisine de rue touristique. On y savoure le Beni Dakgangjeong (50 ans de poulet et crevettes croustillantes) et les galettes de pommes de terre fraîchement râpées dans l'allée des buchim (Yeongmine, Jinbujip).",
      "tags": [
        "#BeniDakgangjeong",
        "#GalettePommeDeTerre",
        "#CroquettePoisson",
        "#SaveursGangneung"
      ]
    },
    "es": {
      "marketName": "Mercado Jungang de Gangneung",
      "name": "Beni Dakgangjeong · Tortitas de Yeongmine",
      "nickname": "50 años de pollo frito y tortitas de patata de Gangneung",
      "storeName": "Beni Dakgangjeong · Yeongmine Buchim",
      "career": "50 años de tradición",
      "specialty": "Pollo y langostinos caramelizados · Tortitas de patata · Crepes de trigo sarraceno",
      "quote": "«Desde aperitivos crujientes hasta comida tradicional de Gangwon, empieza aquí tu ruta gastronómica.»",
      "story": "Combina el ambiente cotidiano con la cocina callejera. Destaca Beni Dakgangjeong (50 años sirviendo pollo y langostinos crujientes) y el callejón de tortitas donde preparan tortitas de patata 100% recién ralladas al momento (Yeongmine, Jinbujip).",
      "tags": [
        "#BeniDakgangjeong",
        "#TortitaDePatata",
        "#CroquetaDePescado",
        "#SaborGangneung"
      ]
    }
  },
  "mer_dongmun": {
    "en": {
      "marketName": "Dongmun Traditional Market",
      "name": "Jina · Obok · Siruwon Omegi-tteok · Seongchang Fishery",
      "nickname": "Jeju Artisanal Omegi Rice Cakes & Silver Hairtail",
      "storeName": "Jina Tteokjip · Obok Tteokjip · Seongchang Susan",
      "career": "Jeju Flagship Market",
      "specialty": "Red Bean, Black Sesame, Nut & Tangerine Omegi-tteok · Tilefish · Hairtail",
      "quote": "“From Omegi rice cakes to tangerines and seafood, meet Jeju’s true flavors.”",
      "story": "Jeju’s premier market for local produce and seafood. Famous for Jina, Obok, and Siruwon Omegi-tteok (offering red bean, black sesame, nut, and tangerine rice cakes with nationwide shipping) and Seongchang Fishery (Jeju tilefish and silver hairtail).",
      "tags": [
        "#JejuOmegiTteok",
        "#SeongchangFishery",
        "#Hallabong",
        "#JejuDongmun"
      ]
    },
    "ja": {
      "marketName": "済州東門市場",
      "name": "ジナ・オボク・シルウォン オメギトック · ソンチャンスサン",
      "nickname": "済州の手作りオメギトックと銀太刀魚",
      "storeName": "ジナ餅屋 · オボク餅屋 · ソンチャン水産",
      "career": "済州を代表する最大市場",
      "specialty": "小豆・黒胡麻・ナッツ・みかんのオメギトック · アマダイ · 太刀魚",
      "quote": "「オメギトックから柑橘類、新鮮な魚介まで、済州の味に出会えます。」",
      "story": "済州で最も歴史ある最大規模の市場。小豆、黒胡麻、ナッツ、みかん味など全国配送も対応する手作りオメギトックの名店（ジナ、オボク、シルウォン）や、済州産アマダイと銀太刀魚を扱うソンチャン水産が代表的です。",
      "tags": [
        "#済州オメギトック",
        "#ソンチャン水産",
        "#ハルラボン",
        "#東門夜市場"
      ]
    },
    "zh": {
      "marketName": "济州东门传统市场",
      "name": "真我·五福·蒸糕苑 偶米基年糕 · 成昌水产",
      "nickname": "济州手工黑米年糕与银白带鱼",
      "storeName": "真我年糕店 · 五福年糕店 · 成昌水产",
      "career": "济州代表性核心大集市",
      "specialty": "红豆·黑芝麻·坚果·柑橘偶米基年糕 · 甘鲷 · 银带鱼",
      "quote": "“从特色偶米基年糕到鲜甜柑橘与海鲜，领略济州真正风味。”",
      "story": "济州历史最悠久、规模最大的综合市场。拥有支持全韩配送红豆、黑芝麻、坚果及柑橘风味的手工偶米基年糕名铺（真我、五福、蒸糕苑），以及专营济州甘鲷与鲜捕银带鱼的成昌水产。",
      "tags": [
        "#济州年糕",
        "#成昌水产",
        "#济州汉拿峰",
        "#东门夜市"
      ]
    },
    "fr": {
      "marketName": "Marché traditionnel Dongmun de Jeju",
      "name": "Gâteaux de riz Omegi Jina/Obok · Poissonnerie Seongchang",
      "nickname": "Gâteaux de riz artisanaux de Jeju et poissons nobles",
      "storeName": "Jina Tteokjip · Obok Tteokjip · Seongchang Susan",
      "career": "Marché emblématique de Jeju",
      "specialty": "Omegi-tteok aux haricots rouges, sésame noir & mandarine · Poisson-tuile · Sabre argenté",
      "quote": "« Des gâteaux Omegi aux mandarines et fruits de mer, découvrez la vraie table de Jeju. »",
      "story": "Le marché incontournable de Jeju pour les produits de l'île. Célèbre pour ses boutiques d'Omegi-tteok artisanal (Jina, Obok, Siruwon aux haricots rouges, sésame et agrumes) et la poissonnerie Seongchang proposant poisson-tuile et sabre argenté de Jeju.",
      "tags": [
        "#OmegiTteokJeju",
        "#PoissonnerieSeongchang",
        "#MandarineHallabong",
        "#DongmunJeju"
      ]
    },
    "es": {
      "marketName": "Mercado Tradicional Dongmun de Jeju",
      "name": "Pasteles de arroz Omegi Jina/Obok · Pescadería Seongchang",
      "nickname": "Pasteles artesanales Omegi y pez sable plateado de Jeju",
      "storeName": "Jina Tteokjip · Obok Tteokjip · Seongchang Susan",
      "career": "Mercado insignia de la isla de Jeju",
      "specialty": "Omegi-tteok de judía roja, sésamo negro y mandarina · Pez azulejo · Pez sable",
      "quote": "«Desde pasteles Omegi hasta mandarinas y mariscos, descubre el auténtico sabor de Jeju.»",
      "story": "El mercado más representativo de la isla de Jeju. Célebre por los obradores de pasteles de arroz Omegi-tteok (Jina, Obok, Siruwon con judías rojas, sésamo y mandarina) y Pescados Seongchang con pez sable fresco y pez azulejo local.",
      "tags": [
        "#OmegiTteokJeju",
        "#PescaderiaSeongchang",
        "#MandarinaJeju",
        "#DongmunMercado"
      ]
    }
  },
  "mer_paldalmun": {
    "en": {
      "marketName": "Suwon Paldalmun Market",
      "name": "Maehyang Tongdak (Suwon Fried Chicken Street)",
      "nickname": "Est. 1971 Cauldron Whole Fried Chicken",
      "storeName": "Maehyang Tongdak",
      "career": "Est. 1971 · 55 Yrs",
      "specialty": "Cauldron Whole Fried Chicken · Gizzard Fritters · Market Sundae",
      "quote": "“Suwon’s history and market warmth—fried chicken and sundae await you.”",
      "story": "Grew alongside Suwon Hwaseong Fortress (open daily 08:00~21:00) right next to the 100m Fried Chicken Street of 11 shops. Maehyang Tongdak (opened in 1971) is famous for deep-frying whole chickens without batter in a traditional iron cauldron.",
      "tags": [
        "#MaehyangTongdak1971",
        "#SuwonChickenStreet",
        "#CauldronChicken",
        "#Hwaseong"
      ]
    },
    "ja": {
      "marketName": "水原八達門市場 (南門)",
      "name": "梅香トンダッ (水原チキン通り)",
      "nickname": "1971年創業の鉄釜丸揚げチキン",
      "storeName": "梅香トンダッ",
      "career": "1971年創業 · 55年の歴史",
      "specialty": "鉄釜丸揚げチキン · 砂肝揚げ · 市場スンデ",
      "quote": "「水原の歴史と市場の人情。熱々のチキンとスンデが迎えてくれます。」",
      "story": "世界遺産・水原華城とともに発展してきた市場。11軒の専門店が立ち並ぶチキン通りに位置する「梅香トンダッ」（1971年創業）は、衣をつけずに昔ながらの伝統的な鉄釜で丸ごと揚げる香ばしい丸鶏揚げで有名です。",
      "tags": [
        "#梅香トンダッ1971",
        "#水原チキン通り",
        "#鉄釜チキン",
        "#水原華城"
      ]
    },
    "zh": {
      "marketName": "水原八达门市场 (南门)",
      "name": "梅香整鸡 (水原炸鸡街)",
      "nickname": "始于1971年的传统铁锅整炸全鸡",
      "storeName": "梅香整鸡",
      "career": "始于1971年 · 55年风味",
      "specialty": "传统铁锅整炸全鸡 · 炸鸡胗 · 传统米肠",
      "quote": "“水原的厚重历史与集市人情，美味炸鸡与米肠在此恭候。”",
      "story": "伴随世界文化遗产水原华城发展至今的传统集市。紧邻拥有11家店铺的水原炸鸡特色街，其中1971年开业的老字号“梅香整鸡”以不裹厚面糊、直接放入传统大铁锅整只烹炸的焦香原汁脆皮鸡而享誉全韩。",
      "tags": [
        "#梅香整鸡1971",
        "#水原炸鸡街",
        "#铁锅炸全鸡",
        "#水原华城"
      ]
    },
    "fr": {
      "marketName": "Marché Paldalmun de Suwon",
      "name": "Maehyang Tongdak (Rue du poulet frit de Suwon)",
      "nickname": "Poulet frit entier au chaudron depuis 1971",
      "storeName": "Maehyang Tongdak",
      "career": "Fondé en 1971 · 55 ans d'histoire",
      "specialty": "Poulet entier frit au chaudron de fonte · Gésiers frits · Sundae",
      "quote": "« L'histoire de Suwon et la chaleur du marché : poulet croustillant et sundae vous attendent. »",
      "story": "Développé aux abords de la forteresse Hwaseong de Suwon. Situé dans la célèbre allée du poulet frit comptant 11 enseignes, Maehyang Tongdak (ouvert en 1971) est réputé pour frire le poulet entier sans panure épaisse dans un chaudron traditionnel en fonte.",
      "tags": [
        "#MaehyangTongdak1971",
        "#RueDuPouletSuwon",
        "#PouletAuChaudron",
        "#HwaseongSuwon"
      ]
    },
    "es": {
      "marketName": "Mercado Paldalmun de Suwon",
      "name": "Maehyang Tongdak (Calle del pollo frito de Suwon)",
      "nickname": "Pollo entero frito en caldero desde 1971",
      "storeName": "Maehyang Tongdak",
      "career": "Fundado en 1971 · 55 años de solera",
      "specialty": "Pollo entero frito en caldero de hierro · Mollejas fritas · Sundae tradicional",
      "quote": "«La historia de Suwon y la calidez del mercado: pollo frito y sundae te esperan.»",
      "story": "Crecido junto a la fortaleza Suwon Hwaseong. En la emblemática calle de 11 freidurías de pollo, Maehyang Tongdak (abierto en 1971) destaca por freír pollos enteros sin rebozado espeso en grandes calderos de hierro tradicionales.",
      "tags": [
        "#MaehyangTongdak1971",
        "#CalleDelPolloSuwon",
        "#PolloEnCaldero",
        "#HwaseongSuwon"
      ]
    }
  },
  "mer_danyang": {
    "en": {
      "marketName": "Danyang Gugyeong Market",
      "name": "Danyang Garlic Mandu · Danppang Bakery · Black Garlic Chicken",
      "nickname": "Danyang Garlic Gourmet Trio",
      "storeName": "Danyang Garlic Mandu · Danppang Bakery",
      "career": "1st & 6th 5-Day Market",
      "specialty": "Garlic-Oil Dumplings · Garlic Bread · Black Garlic Nurungji Chicken",
      "quote": "“Enjoy delicious garlic creations and the warm atmosphere of a country market.”",
      "story": "Danyang’s largest market (with a 5-day market on the 1st & 6th). Famous for Danyang Garlic Mandu (kneaded with house-simmered garlic oil), Danppang Bakery (famous garlic bread), and Black Garlic Scorched-Rice Dakgangjeong right across the alley.",
      "tags": [
        "#DanyangGarlicMandu",
        "#DanppangBakery",
        "#BlackGarlicChicken",
        "#GarlicSpecialties"
      ]
    },
    "ja": {
      "marketName": "丹陽九景市場",
      "name": "丹陽にんにく餃子 · タンパン製パン所 · 黒にんにくタッカンジョン",
      "nickname": "丹陽にんにくグルメの三銃士",
      "storeName": "丹陽にんにく餃子 · タンパン製パン所",
      "career": "1・6のつく日の五日市",
      "specialty": "にんにく油餃子 · にんにくパン · 黒にんにくおこげタッカンジョン",
      "quote": "「特産のにんにくグルメと田舎市場の温かい情緒を満喫してください。」",
      "story": "丹陽地域最大の市場（毎月1・6日に五日市開催）。自家製にんにくオイルで練り上げた皮が自慢の「丹陽にんにく餃子」や、行列ができるにんにくパン「タンパン製パン所」、香ばしい黒にんにくタッカンジョンが有名です。",
      "tags": [
        "#丹陽にんにく餃子",
        "#タンパン製パン所",
        "#黒にんにくタッカンジョン",
        "#にんにく特産"
      ]
    },
    "zh": {
      "marketName": "丹阳九景市场",
      "name": "丹阳大蒜水饺 · 丹面包工坊 · 黑蒜锅巴炸鸡",
      "nickname": "丹阳大蒜特色美食三大名品",
      "storeName": "丹阳大蒜水饺 · 丹面包工坊",
      "career": "逢一、六日开集五日集市",
      "specialty": "特制蒜油水饺 · 烤蒜面包 · 黑蒜锅巴脆皮炸鸡块",
      "quote": "“品味浓郁可口的大蒜特产，感受乡镇传统集市的温润烟火气。”",
      "story": "丹阳规模最大的传统市场（每月逢1、6日开集）。拥有采用自制慢熬大蒜香油和面调馅的“丹阳大蒜水饺”、香气四溢大排长队的“丹面包工坊”，以及对面巷子里焦脆微甜的“黑蒜锅巴炸鸡块”。",
      "tags": [
        "#丹阳大蒜水饺",
        "#丹面包工坊",
        "#黑蒜炸鸡",
        "#大蒜特色美食"
      ]
    },
    "fr": {
      "marketName": "Marché Gugyeong de Danyang",
      "name": "Raviolis à l'ail de Danyang · Boulangerie Danppang · Poulet à l'ail noir",
      "nickname": "Le trio gourmand à l'ail de Danyang",
      "storeName": "Danyang Garlic Mandu · Danppang Bakery",
      "career": "Marché périodique des 1 et 6 du mois",
      "specialty": "Raviolis à l'huile d'ail · Pain à l'ail · Poulet croustillant à l'ail noir et riz grillé",
      "quote": "« Savourez des créations parfumées à l'ail dans l'ambiance chaleureuse d'un marché local. »",
      "story": "Le plus grand marché de Danyang (avec foire périodique les 1 et 6). Réputé pour les raviolis Mandu pétris à l'huile d'ail maison, le célèbre pain à l'ail de Danppang Bakery, et le poulet frit caramélisé à l'ail noir et au riz grillé nurungji.",
      "tags": [
        "#RaviolisAilDanyang",
        "#BoulangerieDanppang",
        "#PouletAilNoir",
        "#SpecialitesAil"
      ]
    },
    "es": {
      "marketName": "Mercado Gugyeong de Danyang",
      "name": "Empanadillas de ajo de Danyang · Panadería Danppang · Pollo al ajo negro",
      "nickname": "El trío gastronómico de ajo de Danyang",
      "storeName": "Danyang Garlic Mandu · Danppang Bakery",
      "career": "Mercado tradicional de días 1 y 6",
      "specialty": "Empanadillas al aceite de ajo · Pan de ajo · Pollo al ajo negro con arroz tostado",
      "quote": "«Disfruta de sabrosas recetas con ajo y del encanto rústico de un mercado coreano.»",
      "story": "El mercado más grande de Danyang (con feria los días terminados en 1 y 6). Destaca Danyang Garlic Mandu (empanadillas amasadas con aceite de ajo casero), el famoso pan de ajo de Danppang Bakery y el pollo frito al ajo negro con arroz crujiente.",
      "tags": [
        "#ManduDeAjoDanyang",
        "#PanaderiaDanppang",
        "#PolloAlAjoNegro",
        "#AjoDeDanyang"
      ]
    }
  },
  "mer_onyang": {
    "en": {
      "marketName": "Onyang Oncheon Market",
      "name": "Hongdukkae Kalguksu · Hyundai Sikdang · Myeongmul Jjajang",
      "nickname": "Hot Spring Handmade Noodles & Beef Head Soup",
      "storeName": "Hongdukkae Kalguksu · Hyundai Sikdang",
      "career": "4th & 9th 5-Day Market",
      "specialty": "Hand-rolled Kalguksu (6,000 KRW) · Kaljebi · Beef Head Gukbap",
      "quote": "“Enjoy a relaxing hot spring trip and a lively traditional market all at once.”",
      "story": "Stretching 500m with a 5-day market on the 4th & 9th. Famous for Hongdukkae Kalguksu (anchovy-broth hand-cut noodles at 6,000 KRW, Kaljebi 6,500 KRW), Hyundai Sikdang in the Gukbap Alley (beef head soup & blood sausage soup), and Myeongmul Jjajang.",
      "tags": [
        "#HongdukkaeKalguksu",
        "#HyundaiSikdang",
        "#HotSpringMarket",
        "#GreatValue"
      ]
    },
    "ja": {
      "marketName": "温陽温泉伝統市場",
      "name": "ホンドゥッケ・カルグクス · 現代食堂 · 名物ジャージャー麺",
      "nickname": "温泉街の手打ち麺と絶品牛頭クッパ",
      "storeName": "ホンドゥッケ・カルグクス · 現代食堂",
      "career": "4・9のつく日の五日市",
      "specialty": "手打ちカルグクス (6,000ウォン) · カルジェビ · 牛頭クッパ",
      "quote": "「ゆったりとした温泉旅行と活気ある伝統市場を一度に楽しめます。」",
      "story": "500mにわたって広がる温泉街の市場（毎月4・9日に五日市開催）。煮干しだしの手打ちカルグクスが破格の6,000ウォンで楽しめる「ホンドゥッケ・カルグクス」や、クッパ通りの名店「現代食堂」（牛頭クッパ、スンデクッパ）が名物です。",
      "tags": [
        "#ホンドゥッケカルグクス",
        "#現代食堂",
        "#温陽温泉市場",
        "#最高のコスパ"
      ]
    },
    "zh": {
      "marketName": "温阳温泉传统市场",
      "name": "擀面杖手擀刀切面 · 现代食堂 · 名物炸酱面",
      "nickname": "温泉胜地的超实惠手擀面与牛头肉汤饭",
      "storeName": "擀面杖手擀面 · 现代食堂",
      "career": "逢四、九日开集五日集市",
      "specialty": "手擀刀切面 (6,000韩元) · 面片刀切面 · 滋补牛头汤饭",
      "quote": "“惬意温泉泡汤之旅与烟火集市体验兼得的宝藏传统市场。”",
      "story": "全长500米并附带五日集市（逢4、9日开集）的著名温泉市场。以小银鱼浓汤现做手擀刀切面仅需6,000韩元的“擀面杖手擀面”，以及汤饭美食街里的代表老店“现代食堂”（牛头肉汤饭、米肠汤饭）深受喜爱。",
      "tags": [
        "#擀面杖手擀面",
        "#现代食堂",
        "#温阳温泉市场",
        "#超高性价比"
      ]
    },
    "fr": {
      "marketName": "Marché traditionnel d'Onyang Oncheon",
      "name": "Hongdukkae Kalguksu · Restaurant Hyundai · Myeongmul Jjajang",
      "nickname": "Nouilles artisanales et soupe de tête de bœuf de la ville thermale",
      "storeName": "Hongdukkae Kalguksu · Hyundai Sikdang",
      "career": "Marché périodique des 4 et 9 du mois",
      "specialty": "Nouilles Kalguksu coupées au couteau (6 000 KRW) · Kaljebi · Soupe Gukbap",
      "quote": "« Profitez à la fois d'une cure thermale apaisante et de l'énergie d'un grand marché traditionnel. »",
      "story": "S'étendant sur 500 m avec foire périodique les 4 et 9. Célèbre pour Hongdukkae Kalguksu (nouilles artisanales dans un bouillon d'anchois à 6 000 KRW) et le restaurant Hyundai dans l'allée des soupes (soupe de tête de bœuf et boudin sundae).",
      "tags": [
        "#HongdukkaeKalguksu",
        "#RestaurantHyundai",
        "#VilleThermale",
        "#PrixImbattable"
      ]
    },
    "es": {
      "marketName": "Mercado Tradicional de Onyang Oncheon",
      "name": "Hongdukkae Kalguksu · Restaurante Hyundai · Myeongmul Jjajang",
      "nickname": "Fideos caseros y sopa de cabeza de ternera de aguas termales",
      "storeName": "Hongdukkae Kalguksu · Hyundai Sikdang",
      "career": "Mercado tradicional de días 4 y 9",
      "specialty": "Fideos artesanales Kalguksu (6.000 KRW) · Kaljebi · Sopa de cabeza de ternera",
      "quote": "«Combina un relajante viaje a las aguas termales con la animación de un mercado tradicional.»",
      "story": "Se extiende a lo largo de 500 m con feria los días terminados en 4 y 9. Famoso por Hongdukkae Kalguksu (fideos caseros con caldo de anchoas por solo 6.000 KRW) y el restaurante Hyundai en el callejón de sopas Gukbap.",
      "tags": [
        "#HongdukkaeKalguksu",
        "#RestauranteHyundai",
        "#AguasTermales",
        "#ExcelentePrecio"
      ]
    }
  },
  "mer_jukdo": {
    "en": {
      "marketName": "Pohang Jukdo Market",
      "name": "Samhyeongje Raw Fish · Jukdo Snow Crab Town",
      "nickname": "24-Hr Snow Crab & Pohang Mulhoe Full Course",
      "storeName": "Samhyeongje Hoetjip · Jukdo Crab Town",
      "career": "2,500 Stalls · 200 Sashimi Shops",
      "specialty": "Pohang Mulhoe · Snow Crab Full Course · Seasonal Gwamegi",
      "quote": "“Meet the taste of the sea—fresh sashimi, tangy Mulhoe, and winter Gwamegi.”",
      "story": "The largest market on Korea’s east coast with 2,500 stalls and over 200 raw fish restaurants. Home to 24-hour Samhyeongje Hoetjip (snow crab & sashimi full course, Mulhoe, spicy fish stew) and Jukdo Sashimi & Snow Crab Town.",
      "tags": [
        "#SamhyeongjeHoetjip",
        "#JukdoCrabTown",
        "#PohangMulhoe",
        "#EastCoastLargest"
      ]
    },
    "ja": {
      "marketName": "浦項竹島市場",
      "name": "三兄弟刺身・ズワイガニ食堂 · 竹島魚市場",
      "nickname": "24時間ズワイガニと浦項名物ムルフェのフルコース",
      "storeName": "三兄弟刺身店 · 竹島ズワイガニタウン",
      "career": "2,500店舗 · 刺身店200軒の東海岸最大市場",
      "specialty": "浦項ムルフェ · ズワイガニコース · 冬の特産クァメギ",
      "quote": "「海の味に出会う場所。新鮮な刺身、甘酸っぱいムルフェ、冬のクァメギまで。」",
      "story": "2,500店舗と200軒以上の鮮魚店がひしめく東海岸最大の伝統市場。24時間営業でズワイガニと刺身のフルコースやムルフェが堪能できる「三兄弟刺身店」や、竹島ズワイガニタウンが有名です。",
      "tags": [
        "#三兄弟刺身店",
        "#竹島ズワイガニタウン",
        "#浦項ムルフェ",
        "#東海岸最大市場"
      ]
    },
    "zh": {
      "marketName": "浦项竹岛市场",
      "name": "三兄弟海鲜生鱼片·雪蟹食堂 · 竹岛鱼市",
      "nickname": "24小时雪蟹与浦项特产冷汤生鱼片全套宴",
      "storeName": "三兄弟生鱼片店 · 竹岛雪蟹城",
      "career": "拥有2,500家摊位·200家海鲜店的东海岸最大市场",
      "specialty": "浦项特色冷汤生鱼片 · 雪蟹套餐 · 冬季特产秋刀鱼干 (过目鱼)",
      "quote": "“领略纯粹大海之味，品尝生猛活鱼刺身、爽口冷汤鱼与冬季秋刀鱼干。”",
      "story": "东海岸规模最大的综合传统市场，拥有2,500多家商铺及200余家鲜活刺身海鲜餐厅。其中24小时营业、提供肥美雪蟹刺身大餐与酸辣冷汤鱼的“三兄弟生鱼片店”，以及竹岛雪蟹城是游客必访之地。",
      "tags": [
        "#三兄弟生鱼片店",
        "#竹岛雪蟹城",
        "#浦项冷汤鱼",
        "#东海岸最大集市"
      ]
    },
    "fr": {
      "marketName": "Marché Jukdo de Pohang",
      "name": "Poissons & Crabes des Trois Frères · Cité du crabe de Jukdo",
      "nickname": "Crabe des neiges 24h/24 et soupe de poisson cru Mulhoe",
      "storeName": "Samhyeongje Hoetjip · Jukdo Crab Town",
      "career": "2 500 étals · 200 restaurants de sashimi",
      "specialty": "Pohang Mulhoe · Menu dégustation crabe des neiges · Gwamegi d'hiver",
      "quote": "« Goûtez aux trésors de la mer : poissons frais, Mulhoe acidulé et Gwamegi d'hiver. »",
      "story": "Le plus grand marché de la côte Est coréenne avec 2 500 étals et 200 restaurants de poissons crus. Célèbre pour le restaurant des Trois Frères (ouvert 24h/24, crabe des neiges, Mulhoe et soupe épicée Maeuntang) et la cité du crabe.",
      "tags": [
        "#TroisFreresSashimi",
        "#CrabeDesNeiges",
        "#PohangMulhoe",
        "#PlusGrandMarcheEst"
      ]
    },
    "es": {
      "marketName": "Mercado Jukdo de Pohang",
      "name": "Marisquería Los Tres Hermanos · Ciudad del Cangrejo Jukdo",
      "nickname": "Cangrejo de las nieves 24h y menú completo Mulhoe de Pohang",
      "storeName": "Samhyeongje Hoetjip · Jukdo Crab Town",
      "career": "2.500 puestos · 200 marisquerías de sashimi",
      "specialty": "Sopa fría de pescado Mulhoe · Menú de cangrejo de las nieves · Gwamegi de invierno",
      "quote": "«Saborea el mar: pescado fresco, sopa picante Mulhoe y el tradicional Gwamegi invernal.»",
      "story": "El mercado más grande de la costa oriental con 2.500 puestos y más de 200 restaurantes de marisco. Famoso por Los Tres Hermanos (abierto 24 horas, con menús de cangrejo de las nieves y sopa Mulhoe).",
      "tags": [
        "#MarisqueriaTresHermanos",
        "#CangrejoDeLasNieves",
        "#MulhoePohang",
        "#MayorMercadoEste"
      ]
    }
  },
  "mer_seomun": {
    "en": {
      "marketName": "Daegu Seomun Market",
      "name": "Myeongsin Hand-cut Kalguksu (Noodle Alley)",
      "nickname": "Seomun Famous Noodle Alley Kaljebi",
      "storeName": "Myeongsin Son-Kalguksu",
      "career": "10:00~18:30 · Weekend Night Mkt",
      "specialty": "Hand-cut Kalguksu · Kaljebi (Noodles + Dough Flakes) · Flat Dumplings",
      "quote": "“Seomun Market, where Daegu’s long history and vibrant energy come alive!”",
      "story": "Famous for textiles, street food, the Kalguksu Alley, and weekend night market (Fri–Sun). Myeongsin Son-Kalguksu (10:00~18:30) is the flagship stall in the noodle alley, renowned for hearty hand-cut noodles and Kaljebi.",
      "tags": [
        "#MyeongsinKalguksu",
        "#SeomunKaljebi",
        "#FlatDumplings",
        "#SeomunNightMarket"
      ]
    },
    "ja": {
      "marketName": "大邱西門市場",
      "name": "ミョンシン手打ちカルグクス (麺通り)",
      "nickname": "西門市場名物麺通りの絶品カルジェビ",
      "storeName": "ミョンシン手打ちカルグクス",
      "career": "10:00~18:30 · 週末夜市場",
      "specialty": "手打ちカルグクス · カルジェビ (麺＋すいとん) · ペッタンコ餃子",
      "quote": "「大邱の長い歴史と活気あふれるエネルギーが息づく西門市場！」",
      "story": "繊維や多彩な屋台グルメ、カルグクス通りや週末夜市場（金〜日）で名高い朝鮮三大市場の一つ。麺通りを代表する「ミョンシン手打ちカルグクス」（10:00~18:30）は、注文後切り分ける素朴で温かいカルジェビが絶品です。",
      "tags": [
        "#ミョンシンカルグクス",
        "#西門カルジェビ",
        "#ペッタンコ餃子",
        "#西門夜市場"
      ]
    },
    "zh": {
      "marketName": "大邱西门市场",
      "name": "明新纯手工刀切面 (刀切面条街)",
      "nickname": "西门市场著名面食街特色面片刀切面",
      "storeName": "明新手工刀切面",
      "career": "营业时间 10:00~18:30 · 周末夜市",
      "specialty": "手工刀切面 · 面片刀切面 (双拼) · 大邱扁平烤饺子",
      "quote": "“感受大邱悠久历史与蓬勃市井活力的西门传统市场！”",
      "story": "以优质布料纺织品、丰富市井小吃、面条胡同及周末夜市（周五至周日）闻名的朝鲜三大集市之一。面条街老字号“明新纯手工刀切面”（10:00~18:30）以现揉现切的筋道面条与滑嫩面片结合的“面片刀切面”享誉全城。",
      "tags": [
        "#明新手工面",
        "#西门双拼面",
        "#大邱扁饺子",
        "#西门夜市"
      ]
    },
    "fr": {
      "marketName": "Marché Seomun de Daegu",
      "name": "Myeongsin Kalguksu (Allée des nouilles)",
      "nickname": "Les célèbres nouilles et pâtes Kaljebi de Seomun",
      "storeName": "Myeongsin Son-Kalguksu",
      "career": "10h00~18h30 · Marché de nuit le week-end",
      "specialty": "Nouilles artisanales Kalguksu · Kaljebi (nouilles et flocons de pâte) · Raviolis plats",
      "quote": "« Le marché Seomun, où s'expriment l'histoire et l'énergie vibrante de Daegu ! »",
      "story": "Célèbre pour ses textiles, sa gastronomie de rue, son allée de nouilles artisanales et son marché nocturne du week-end. Myeongsin Son-Kalguksu (10h00~18h30) est le stand phare de l'allée, réputé pour son réconfortant Kaljebi.",
      "tags": [
        "#MyeongsinKalguksu",
        "#SeomunKaljebi",
        "#RaviolisPlats",
        "#MarcheDeNuitSeomun"
      ]
    },
    "es": {
      "marketName": "Mercado Seomun de Daegu",
      "name": "Myeongsin Kalguksu (Callejón de los fideos)",
      "nickname": "Los famosos fideos y masa Kaljebi del mercado Seomun",
      "storeName": "Myeongsin Son-Kalguksu",
      "career": "10:00~18:30 · Mercado nocturno de fin de semana",
      "specialty": "Fideos artesanales Kalguksu · Kaljebi (fideos + masa pellizcada) · Empanadillas planas",
      "quote": "«¡El mercado Seomun, donde cobran vida la historia y la energía vibrante de Daegu!»",
      "story": "Famoso por los tejidos, la comida callejera, el callejón de fideos caseros y su animado mercado nocturno (viernes a domingo). Myeongsin Son-Kalguksu (10:00~18:30) es el puesto estandarte del callejón con su reconfortante Kaljebi.",
      "tags": [
        "#MyeongsinKalguksu",
        "#SeomunKaljebi",
        "#EmpanadillasPlanas",
        "#MercadoNocturnoSeomun"
      ]
    }
  },
  "mer_jeonju": {
    "en": {
      "marketName": "Jeonju Nambu Market",
      "name": "Jo Jeom-rye Nammun Pisundae · Yetnal Pisundae",
      "nickname": "Rich Jeonju Blood Sausage & Gukbap Alley",
      "storeName": "Jo Jeom-rye Nammun Pisundae",
      "career": "Since 1984 · Fri & Sat Night Mkt",
      "specialty": "Jeonju Pisundae · Sundae Gukbap · Bean Sprout Soup",
      "quote": "“Feel the warm charm of Jeonju with rich Pisundae and night market treats.”",
      "story": "Close to Jeonju Hanok Village, featuring an 8-stall Sundae Village and Fri–Sat night market. Famous for Jo Jeom-rye Nammun Pisundae (rich sausage stuffed with tofu, meat, egg, vegetables, and offal) and Yetnal Pisundae (a 24-hour landmark since 1984).",
      "tags": [
        "#JoJeomRyePisundae",
        "#YetnalPisundae1984",
        "#JeonjuSundaeAlley",
        "#NightMarket"
      ]
    },
    "ja": {
      "marketName": "全州南部市場",
      "name": "チョ・ジョムレ南門血スンデ · イェンナル血スンデ",
      "nickname": "濃厚な全州血スンデとクッパ通り",
      "storeName": "チョ・ジョムレ南門血スンデ",
      "career": "1984年創業 · 金・土夜市場",
      "specialty": "全州血スンデ · スンデクッパ · もやしクッパ",
      "quote": "「深いコクの血スンデと夜市場の味で、全州の温かい情緒を感じてください。」",
      "story": "全州韓屋村のすぐ隣に位置し、スンデ通りと金・土曜の夜市場で親しまれる名所。豆腐や野菜、卵を練り込んだ濃厚な具材を詰めた「チョ・ジョムレ南門血スンデ」や、1984年から24時間愛され続ける「イェンナル血スンデ」が代表的です。",
      "tags": [
        "#チョジョムレ血スンデ",
        "#イェンナル血スンデ1984",
        "#全州スンデ通り",
        "#全州夜市場"
      ]
    },
    "zh": {
      "marketName": "全州南部市场",
      "name": "赵占礼南门血米肠 · 传统老铺血米肠",
      "nickname": "香浓全州血米肠与汤饭美食胡同",
      "storeName": "赵占礼南门血米肠",
      "career": "始于1984年 · 周五周六夜市",
      "specialty": "全州纯手工血米肠 · 米肠汤饭 · 豆芽汤饭",
      "quote": "“品尝浓郁可口的传统血米肠与夜市小吃，感受全州的人情温度。”",
      "story": "紧邻全州韩屋村，拥有聚集多家米肠名店的米肠胡同与周五、周六常设夜市。招牌店铺包括在血肠中包裹豆腐、肉糜、鸡蛋与时蔬而香醇扑鼻的“赵占礼南门血米肠”，以及自1984年起24小时营业的“传统老铺血米肠”。",
      "tags": [
        "#赵占礼血米肠",
        "#传统血米肠1984",
        "#全州米肠胡同",
        "#南部夜市"
      ]
    },
    "fr": {
      "marketName": "Marché Nambu de Jeonju",
      "name": "Jo Jeom-rye Nammun Pisundae · Pisundae Traditionnel",
      "nickname": "L'allée gourmande du boudin Pisundae et soupes de Jeonju",
      "storeName": "Jo Jeom-rye Nammun Pisundae",
      "career": "Depuis 1984 · Marché de nuit ven & sam",
      "specialty": "Pisundae de Jeonju · Soupe Sundae Gukbap · Soupe de germes de soja",
      "quote": "« Ressentez l'hospitalité chaleureuse de Jeonju avec un riche boudin Pisundae et le marché de nuit. »",
      "story": "Voisin du village hanok de Jeonju, avec son allée de 8 maisons de boudin et son marché nocturne du week-end. Célèbre pour Jo Jeom-rye Nammun Pisundae (boudin artisanal garni de tofu, viande, œuf et légumes) et Yetnal Pisundae (ouvert 24h/24 depuis 1984).",
      "tags": [
        "#JoJeomRyePisundae",
        "#PisundaeTraditionnel",
        "#AlleeDuSundaeJeonju",
        "#MarcheDeNuit"
      ]
    },
    "es": {
      "marketName": "Mercado Nambu de Jeonju",
      "name": "Jo Jeom-rye Nammun Pisundae · Morcilla Tradicional",
      "nickname": "El callejón de morcilla Pisundae y sopas de Jeonju",
      "storeName": "Jo Jeom-rye Nammun Pisundae",
      "career": "Desde 1984 · Mercado nocturno vie y sáb",
      "specialty": "Morcilla tradicional Pisundae · Sopa Sundae Gukbap · Sopa de brotes de soja",
      "quote": "«Siente la calidez de Jeonju con una reconfortante morcilla Pisundae y puestos nocturnos.»",
      "story": "Junto a la aldea Hanok de Jeonju, con su célebre callejón de morcillas y mercado nocturno de fin de semana. Destaca Jo Jeom-rye Nammun Pisundae (morcilla artesanal rellena de tofu, carne, huevo y verduras) y Yetnal Pisundae (abierto 24 horas desde 1984).",
      "tags": [
        "#JoJeomRyePisundae",
        "#MorcillaJeonju",
        "#CallejonDeSundae",
        "#MercadoNocturno"
      ]
    }
  },
  "mer_yangdong": {
    "en": {
      "marketName": "Gwangju Yangdong Market",
      "name": "1969 Yangdong Tongdak · Suil Tongdak",
      "nickname": "Honam’s Largest Market Fried Chicken & Skate Alley",
      "storeName": "1969 Yangdong Tongdak · Suil Tongdak",
      "career": "Since 1969 · 50,000th Good Shop",
      "specialty": "Yangdong Fried Chicken · Fermented Skate (Hongeo) · Dried Seafood",
      "quote": "“Experience the generous hospitality of Namdo and Gwangju’s signature delicacies.”",
      "story": "The largest market in Honam, handling 90% of Korea’s skate (Hongeo) consumption alongside a bustling poultry street. Home to 1969 Yangdong Tongdak (registered as Korea’s 50,000th Good Price Shop) and its famous rival Suil Tongdak.",
      "tags": [
        "#1969YangdongTongdak",
        "#SuilTongdak",
        "#HonamLargestMarket",
        "#GwangjuTaste"
      ]
    },
    "ja": {
      "marketName": "光州良洞市場",
      "name": "1969良洞トンダッ · 水一トンダッ",
      "nickname": "湖南最大市場の丸鶏チキンとエイ通り",
      "storeName": "1969良洞トンダッ · 水一トンダッ",
      "career": "1969年創業 · 韓国第5万号「善良な価格店」",
      "specialty": "良洞丸鶏チキン · 発酵エイ (ホンオ) · 各種乾物",
      "quote": "「南道の気前よい人情と光州自慢の名物チキンをご体験ください。」",
      "story": "韓国全体のガンギエイ（ホンオ）消費量の90%を扱う湖南地方最大の市場。1969年創業で韓国第5万号の良心価格店に指定された「1969良洞トンダッ」と、並んで愛される名ライバル「水一トンダッ」が代表的です。",
      "tags": [
        "#1969良洞トンダッ",
        "#水一トンダッ",
        "#湖南最大市場",
        "#光州グルメ"
      ]
    },
    "zh": {
      "marketName": "光州良洞市场",
      "name": "1969良洞整鸡 · 水一整鸡",
      "nickname": "湖南最大市场的招牌炸整鸡与鳐鱼一条街",
      "storeName": "1969良洞整鸡 · 水一整鸡",
      "career": "始于1969年 · 韩国第5万家良心示范店",
      "specialty": "良洞传统炸鸡 · 发酵鳐鱼 · 各类海味干货",
      "quote": "“感受南道慷慨好客的人情味与光州自豪的招牌美味！”",
      "story": "承担全韩90%发酵鳐鱼流通量的湖南地区最大传统集市。这里以自1969年起营业、被韩国评为第5万家公道价格模范店的“1969良洞整鸡”，以及相邻齐名的老对手“水一整鸡”为代表名店。",
      "tags": [
        "#1969良洞整鸡",
        "#水一整鸡",
        "#湖南最大集市",
        "#光州名味"
      ]
    },
    "fr": {
      "marketName": "Marché Yangdong de Gwangju",
      "name": "1969 Yangdong Tongdak · Suil Tongdak",
      "nickname": "Le poulet frit emblématique du plus grand marché du Honam",
      "storeName": "1969 Yangdong Tongdak · Suil Tongdak",
      "career": "Depuis 1969 · 50 000e 'Boutique à prix juste'",
      "specialty": "Poulet frit traditionnel de Yangdong · Raie fermentée (Hongeo) · Poissons séchés",
      "quote": "« Découvrez la générosité chaleureuse du Namdo et les saveurs emblématiques de Gwangju. »",
      "story": "Le plus grand marché du Honam, traitant 90% de la consommation coréenne de raie fermentée avec une rue de volailles très réputée. Célèbre pour le 1969 Yangdong Tongdak (classé 50 000e établissement coréen à prix solidaire) et son légendaire rival Suil Tongdak.",
      "tags": [
        "#1969YangdongTongdak",
        "#SuilTongdak",
        "#PlusGrandMarcheHonam",
        "#GourmandiseGwangju"
      ]
    },
    "es": {
      "marketName": "Mercado Yangdong de Gwangju",
      "name": "1969 Yangdong Tongdak · Suil Tongdak",
      "nickname": "El pollo frito tradicional del mayor mercado de Honam",
      "storeName": "1969 Yangdong Tongdak · Suil Tongdak",
      "career": "Desde 1969 · Comercio n.º 50.000 de precio justo",
      "specialty": "Pollo frito entero Yangdong · Raya fermentada (Hongeo) · Pescado seco",
      "quote": "«Experimenta la generosa hospitalidad de Namdo y los platos más célebres de Gwangju.»",
      "story": "El mercado más grande de la región de Honam, responsable del 90% del consumo de raya en Corea y con una vibrante calle de aves. Conocido por el 1969 Yangdong Tongdak (reconocido local de precio ejemplar n.º 50.000) y su famoso competidor Suil Tongdak.",
      "tags": [
        "#1969YangdongTongdak",
        "#SuilTongdak",
        "#MayorMercadoHonam",
        "#SaborGwangju"
      ]
    }
  },
  "mer_yeosu": {
    "en": {
      "marketName": "Yeosu Fishery Market",
      "name": "Sandeul Hoetjip (1F Live Fish & 2F Dining)",
      "nickname": "Yeosu Sea Flounder, Red Seabream & Sea Eel",
      "storeName": "Sandeul Hoetjip",
      "career": "Yeosu Signature Fish Market",
      "specialty": "Live & Aged Sashimi (Flounder, Seabream) · Sea Eel · Spicy Fish Stew",
      "quote": "“Meet Yeosu’s signature fish market filled with the freshness of the southern sea.”",
      "story": "Pick fresh live fish and seafood on the 1st floor for takeout or enjoy it with spicy fish stew (Maeuntang) at the 2nd-floor dining rooms. Sandeul Hoetjip is famous for seasonal flounder, rockfish, red seabream, and sea eel.",
      "tags": [
        "#SandeulHoetjip",
        "#YeosuSashimi",
        "#SeaEel",
        "#YeosuFishMarket"
      ]
    },
    "ja": {
      "marketName": "麗水水産市場",
      "name": "サンデュル刺身店 (1階活魚＆2階食堂)",
      "nickname": "麗水名物のヒラメ・真鯛・ハモ刺身",
      "storeName": "サンデュル刺身店",
      "career": "麗水を代表する活魚水産市場",
      "specialty": "活魚・熟成刺身 (ヒラメ・真鯛) · ハモ · 海鮮メウンタン",
      "quote": "「南の海の豊かな新鮮さに満ちた、麗水の代表的な魚市場に出会えます。」",
      "story": "1階で活きのいい魚や海鮮を選んでテイクアウトしたり、2階のヤンニョム食堂ですぐにメウンタン（辛い魚のアラ鍋）と一緒に味わえる魚市場。「サンデュル刺身店」は旬のヒラメ、クロソイ、真鯛、ハモの新鮮な刺身で有名です。",
      "tags": [
        "#サンデュル刺身店",
        "#麗水刺身",
        "#ハモ",
        "#麗水水産市場"
      ]
    },
    "zh": {
      "marketName": "丽水水产市场",
      "name": "山野海鲜刺身店 (1楼活鱼海鲜 & 2楼配料食堂)",
      "nickname": "丽水名产比目鱼·真鲷·海鳗刺身",
      "storeName": "山野生鱼片店",
      "career": "丽水代表性水产活鱼集市",
      "specialty": "鲜活生鱼片 (比目鱼·真鲷) · 季节海鳗 · 辣鲜鱼汤",
      "quote": "“领略充满南海纯净鲜活气息的丽水标志性海鲜水产集市。”",
      "story": "在1楼挑选鲜活游动的海鱼与海鲜直接打包，或带至2楼配料餐厅搭配滚烫鲜辣鱼汤即刻享用的地道水产集市。其中“山野海鲜刺身店”以当季肥美的比目鱼、黑鮋、真鲷及夏季鲜嫩海鳗刺身闻名。",
      "tags": [
        "#山野刺身店",
        "#丽水生鱼片",
        "#丽水海鳗",
        "#丽水水产市场"
      ]
    },
    "fr": {
      "marketName": "Marché aux poissons de Yeosu",
      "name": "Sandeul Hoetjip (1er étage poissons vivants & 2e dégustation)",
      "nickname": "Flet, daurade royale et anguille de mer de Yeosu",
      "storeName": "Sandeul Hoetjip",
      "career": "Marché aux poissons emblématique de Yeosu",
      "specialty": "Sashimi frais (flet, daurade) · Anguille de mer · Soupe épicée Maeuntang",
      "quote": "« Découvrez le marché aux poissons phare de Yeosu gorgé de la fraîcheur de la mer du Sud. »",
      "story": "Choisissez vos poissons et fruits de mer vivants au 1er étage à emporter ou dégustez-les directement au 2e étage avec une soupe de poisson épicée Maeuntang. Sandeul Hoetjip est réputé pour son flet, son sébaste, sa daurade royale et son anguille de mer de saison.",
      "tags": [
        "#SandeulHoetjip",
        "#SashimiYeosu",
        "#AnguilleDeMer",
        "#MarchePoissonsYeosu"
      ]
    },
    "es": {
      "marketName": "Mercado de Pescado de Yeosu",
      "name": "Sandeul Hoetjip (Pescado fresco 1.ª planta y comedor 2.ª planta)",
      "nickname": "Lenguado, dorada y congrio fresco de Yeosu",
      "storeName": "Sandeul Hoetjip",
      "career": "Mercado de pescado insignia de Yeosu",
      "specialty": "Sashimi fresco (lenguado, dorada) · Congrio · Sopa picante Maeuntang",
      "quote": "«Visita el mercado de pescado emblemático de Yeosu con toda la frescura del mar del Sur.»",
      "story": "Elige pescado y marisco vivo en la primera planta para llevar o saboréalo en el comedor de la segunda planta junto a una reconfortante sopa picante Maeuntang. Sandeul Hoetjip destaca por su lenguado fresco, dorada y congrio de temporada.",
      "tags": [
        "#SandeulHoetjip",
        "#SashimiYeosu",
        "#CongrioYeosu",
        "#MercadoPescadoYeosu"
      ]
    }
  }
};

/* ---------- BTS TEST 질문 & 결과 다국어 (영어/일본어/중국어 및 글로벌 공통) ---------- */
window.IEUM_BTS_I18N = {
  en: {
    questions: [
      {
        id: 1,
        question: 'You just arrived at a lively Korean traditional market! Where do your feet take you first?',
        options: [
          { text: 'The sizzling food alley filled with savory pancake and BBQ aromas', scores: { foodie: 3, night: 1 } },
          { text: 'A friendly stall where a merchant waves and chats with big smiles', scores: { talk: 3 } },
          { text: 'A charming alley of handmade crafts and young artisan cafes', scores: { stroll: 3 } },
          { text: 'Stalls piled high with fresh local seafood and seasonal fruits', scores: { smart: 3, ocean: 2 } },
        ],
      },
      {
        id: 2,
        question: 'What kind of market vibe excites you the most?',
        options: [
          { text: 'Bustling, high-energy hotspots packed with food lovers!', scores: { foodie: 2, night: 2 } },
          { text: 'Warm conversations with merchants asking “How do I eat this?”', scores: { talk: 3 } },
          { text: 'Strolling through hidden photo spots and retro alleys at my own pace', scores: { stroll: 3 } },
          { text: 'Feeling the sea breeze or local countryside charm while picking specialties', scores: { ocean: 3, smart: 1 } },
        ],
      },
      {
        id: 3,
        question: 'A merchant hands you a free hot sample saying “Try a bite!” What do you do?',
        options: [
          { text: '“Wow, delicious!” Order a full plate right away and hop to the next stall!', scores: { foodie: 3 } },
          { text: '“What’s your secret recipe?” Chat happily and get bonus pieces!', scores: { talk: 3 } },
          { text: 'Snap a great photo first, share with friends, and savor every bite', scores: { stroll: 2, night: 2 } },
          { text: 'Check the price and pack a gift box for family and friends', scores: { smart: 3, ocean: 1 } },
        ],
      },
      {
        id: 4,
        question: 'When is your ideal time for a traditional market outing?',
        options: [
          { text: 'Hungry afternoon—feasting on hot pancakes and noodles!', scores: { foodie: 2, talk: 1 } },
          { text: 'Romantic night market hours when lanterns and food carts light up', scores: { night: 3, stroll: 1 } },
          { text: 'Sunny afternoon paired with a walk around a nearby Hanok village', scores: { stroll: 3 } },
          { text: 'Early morning when fresh seafood and warm rice cakes come out', scores: { ocean: 2, smart: 2 } },
        ],
      },
      {
        id: 5,
        question: 'At the end of your market tour, what is inside your shopping bag?',
        options: [
          { text: 'Street snacks like Bindaetteok, Mayak Gimbap, and flat dumplings', scores: { foodie: 3, night: 1 } },
          { text: 'A silk scarf or fashion item personally styled for me by the merchant', scores: { talk: 3, smart: 1 } },
          { text: 'Handmade fruit syrup, local goods, and retro postcards from the Youth Mall', scores: { stroll: 3 } },
          { text: 'Regional specialties like Sokcho sweet chicken or Jeju Omegi rice cakes', scores: { ocean: 3, smart: 2 } },
        ],
      },
      {
        id: 6,
        question: 'How would you sum up today’s market trip in one line on social media?',
        options: [
          { text: '“I wish I had two stomachs… Conquered the 100-year food alley!”', scores: { foodie: 3 } },
          { text: '“Laughed so much with the merchant that two hours flew by!”', scores: { talk: 3 } },
          { text: '“Where tradition meets hip vibes—took 100 aesthetic photos today ✨”', scores: { stroll: 3 } },
          { text: '“Unforgettable night sea and glowing night market food stalls!”', scores: { night: 2, ocean: 2 } },
        ],
      },
    ],
    results: {
      foodie: {
        badge: 'Food Explorer × High Energy',
        title: '100-Year Food Alley Gourmet Explorer',
        desc: 'Your heart beats faster at the sound of sizzling griddles! You love hunting down legendary street food stalls and tasting authentic flavors.',
        matchReason: 'Gwangjang Market’s endless alleys of crispy mung bean pancakes, yukhoe, and mini gimbap are a paradise for your taste buds!',
      },
      talk: {
        badge: 'Warm Talker × Social',
        title: 'Heartwarming Market Soul Collector',
        desc: 'More than just shopping, you treasure friendly banter, warm smiles, and the generous “bonus (deom)” culture of Korean merchants.',
        matchReason: 'Meet the famous Namdaemun Scarf Master who styles visitors in 3 seconds with unforgettable humor!',
      },
      stroll: {
        badge: 'Aesthetic Stroller × Sensibility',
        title: 'Romantic Retro Alley Stroller',
        desc: 'You love walking slowly through alleys where century-old heritage meets young creative workshops, discovering hidden cafes and photo spots.',
        matchReason: 'Jeonju Nambu Market—combining a 1F soup alley with a hip 2F Youth Mall—will capture your heart!',
      },
      night: {
        badge: 'Night Market × Passion',
        title: 'Starlight Night Market Romanticist',
        desc: 'Your excitement peaks when warm lanterns light up after sunset! You love lively night breezes and global street food stalls.',
        matchReason: 'Busan Bupyeong Kkangtong Night Market awaits you with glowing food carts and hot tofu pouch broth!',
      },
      ocean: {
        badge: 'Local Specialty × Traveler',
        title: 'Sea-Breeze Local Specialty Hunter',
        desc: 'A true travel pro who loves tasting ocean-fresh seafood and packing signature regional delicacies straight from the port.',
        matchReason: 'Sokcho Tourist & Fishery Market—filled with crispy cauldron chicken and stuffed squid—is your dream stop!',
      },
      smart: {
        badge: 'Smart Shopper × Practical',
        title: 'Treasure-Hunting Market Master',
        desc: 'You have a sharp eye for picking the best local specialties, fresh fruits, and must-buy souvenirs at great value.',
        matchReason: 'Jeju Dongmun Market lets you enjoy mugwort rice cakes, sweet tangerines, and black pork all in one place!',
      },
    },
  },
  ja: {
    questions: [
      {
        id: 1,
        question: '久しぶりに訪れた伝統市場！入口に入った瞬間、最初に足が向かう場所は？',
        options: [
          { text: 'ジュージュー鉄板の音と香ばしい匂いが漂うグルメ横丁', scores: { foodie: 3, night: 1 } },
          { text: '「ちょっと見ていって〜」商人の陽気な掛け声が聞こえるお店', scores: { talk: 3 } },
          { text: '可愛い雑貨や青年商人の個性あふれる工房・カフェ通り', scores: { stroll: 3 } },
          { text: '旬の特産品や新鮮な海産物・果物が山積みの屋台', scores: { smart: 3, ocean: 2 } },
        ],
      },
      {
        id: 2,
        question: '市場を見物するとき、一番好きな雰囲気は？',
        options: [
          { text: '人で賑わい活気あふれるホットプレイス市場！', scores: { foodie: 2, night: 2 } },
          { text: '商人と目を合わせて「これどうやって食べるの？」とおしゃべりする雰囲気', scores: { talk: 3 } },
          { text: '路地裏のフォトスポットを撮りながらゆったり散歩する感性コース', scores: { stroll: 3 } },
          { text: '潮風や旅先の風景を感じながら特産品を選ぶローカルな雰囲気', scores: { ocean: 3, smart: 1 } },
        ],
      },
      {
        id: 3,
        question: 'お店の人が「味見してみて〜」と出来立てを一口くれたとき、あなたは？',
        options: [
          { text: '「すごく美味しい！」その場で1人前注文して隣の店も食べ歩き！', scores: { foodie: 3 } },
          { text: '「秘訣は何ですか？」リアクション満点で話が盛り上がりおまけもゲット', scores: { talk: 3 } },
          { text: 'きれいに認証샷を撮って友達にシェアしてからじっくり味わう', scores: { stroll: 2, night: 2 } },
          { text: '価格と構成をしっかり見て家族・友人のお土産用まで賢く包んでもらう', scores: { smart: 3, ocean: 1 } },
        ],
      },
      {
        id: 4,
        question: '理想の伝統市場お出かけ時間帯は？',
        options: [
          { text: 'お腹が空く昼〜午後、熱々の麺とチヂミを広げて楽しむグルメタイム', scores: { foodie: 2, talk: 1 } },
          { text: '華やかな照明が灯り屋台通りが目覚めるロマンチックな夜市タイム', scores: { night: 3, stroll: 1 } },
          { text: '日差しの良い午後、韓屋村の散策と一緒に立ち寄る感性タイム', scores: { stroll: 3 } },
          { text: '朝早く競り場の活気と出来立てのお餅・海産物に出会う朝タイム', scores: { ocean: 2, smart: 2 } },
        ],
      },
      {
        id: 5,
        question: '市場ツアーを終えて両手いっぱいに持っている買い物袋の主役は？',
        options: [
          { text: 'ピンデトッ、麻薬キンパ、平餃子など食べきれない屋台おやつ', scores: { foodie: 3, night: 1 } },
          { text: 'スカーフおじさんが私の顔色に合わせて選んでくれたシルクスカーフ', scores: { talk: 3, smart: 1 } },
          { text: '青年モールの手作りシロップやローカル絵葉書など感性あふれるお土産', scores: { stroll: 3 } },
          { text: '束草タッカンジョンや済州オメギ餅など地域代表の特産品ボックス', scores: { ocean: 3, smart: 2 } },
        ],
      },
      {
        id: 6,
        question: '今日訪れた市場をSNSや日記に一行で記録するなら？',
        options: [
          { text: '「胃袋が二つあったらいいのに…100年グルメ横丁完全制覇！」', scores: { foodie: 3 } },
          { text: '「店主のトークにハマって笑っていたら2時間あっという間！人情あふれる場所」', scores: { talk: 3 } },
          { text: '「伝統とレトロ感性が共存する路地、今日だけで写真100枚撮った✨」', scores: { stroll: 3 } },
          { text: '「夜の海と夜市の灯りの下で楽しんだ最高のローカル旅行コース！」', scores: { night: 2, ocean: 2 } },
        ],
      },
    ],
    results: {
      foodie: {
        badge: 'グルメ探検 × エネルギー型',
        title: '五感満足！100年グルメ横丁の探検家',
        desc: '鉄板の音と香ばしい匂いに胸が躍るあなた！市場の路地裏に隠れた老舗グルメを食べ歩くのが大好きな美食家タイプです。',
        matchReason: '100年の歴史を持つ緑豆チヂミ・ユッケ・麻薬キンパ横丁が広がる「広蔵市場」が相性抜群です！',
      },
      talk: {
        badge: '商人とおしゃべり × 人気者型',
        title: '商人のトークに染み込む人情コレクター',
        desc: '買い物だけでなく、商人と目を合わせて交わす愉快な会話と温かい「おまけ文化」に旅の幸せを感じるタイプです。',
        matchReason: '3秒でスカーフを素敵に巻いて世界中の客を笑顔にする「南大門市場」で最高の出会いを！',
      },
      stroll: {
        badge: '見物・散策 × 感性型',
        title: '百年路地のロマンを歩く感性散歩家',
        desc: '古い市場の情緒と若い感覚が調和した路地をゆっくり歩き、自分だけのフォトスポットや物語を見つけるのが好きです。',
        matchReason: '1階のクッパ横丁と2階青年モールの工房・カフェが共存する「全州南部市場」がぴったりです！',
      },
      night: {
        badge: '夜市ツアー × 情熱型',
        title: '星空の下で目覚める夜市ロマンチスト',
        desc: '日が暮れて市場に温かい電球が灯るとテンションが最高潮に！活気ある夜風と屋台グルメを愛するお祭りタイプです。',
        matchReason: '韓国初の常設夜市と熱々の油揚げ巾着おでんが待つ「釜山・富平カントン市場」をおすすめします！',
      },
      ocean: {
        badge: 'ローカル特産 × 旅行型',
        title: '潮風を抱いたローカル特産品ハンター',
        desc: 'その土地ならではの産地直送の海産物と名物おやつを両手いっぱいに手に入れたい旅の上級者です。',
        matchReason: '東海の新鮮な海産物と釜タッカンジョン、イカスンデの香りが満ちる「束草観光水産市場」が最高の旅先です！',
      },
      smart: {
        badge: 'お得ショッピング × 実利型',
        title: '宝物のような名物を見つける市場の達人',
        desc: '良質な地域特産品とグルメを賢く選び、市場の隅々の名所を逃さないスマートな探訪家です。',
        matchReason: 'よもぎオメギ餅から甘いみかん、夜市の黒豚グルメまで一度に揃う「済州・東門在来市場」がぴったり！',
      },
    },
  },
  zh: {
    questions: [
      {
        id: 1,
        question: '来到热闹的韩国传统市场！刚进入口，你的脚步最先迈向哪里？',
        options: [
          { text: '铁板滋滋作响、香气扑鼻的百年美食胡同', scores: { foodie: 3, night: 1 } },
          { text: '“过来看看呀~”传来商人热情招呼声的店铺', scores: { talk: 3 } },
          { text: '充满可爱小物与青年商人创意工坊的文艺街区', scores: { stroll: 3 } },
          { text: '堆满时令特产、新鲜海鲜与水果的丰盛摊位', scores: { smart: 3, ocean: 2 } },
        ],
      },
      {
        id: 2,
        question: '逛传统市场时，你最喜欢什么样的氛围？',
        options: [
          { text: '人声鼎沸、充满活力的网红美食市场！', scores: { foodie: 2, night: 2 } },
          { text: '与摊主眼神交流、聊着“这个怎么吃最好？”的亲切氛围', scores: { talk: 3 } },
          { text: '在复古胡同里寻找隐藏拍照点、悠闲漫步的文艺路线', scores: { stroll: 3 } },
          { text: '吹着海风或感受当地风情、挑选地道特产的旅行氛围', scores: { ocean: 3, smart: 1 } },
        ],
      },
      {
        id: 3,
        question: '摊主阿姨笑着递来刚做好的美食说“尝一口看看~”，你会？',
        options: [
          { text: '“哇太好吃了！”当场点一份，接着继续打卡隔壁摊位！', scores: { foodie: 3 } },
          { text: '“阿姨秘方是什么呀？”热情互动聊得超投机，还收获额外赠品', scores: { talk: 3 } },
          { text: '先拍张好看的认证照分享给朋友，再细细品尝美味', scores: { stroll: 2, night: 2 } },
          { text: '仔细看价格与品质，顺便把送家人朋友的伴手礼一起打包', scores: { smart: 3, ocean: 1 } },
        ],
      },
      {
        id: 4,
        question: '你心目中最完美的传统市场出游时间段是？',
        options: [
          { text: '微饿的午后，摆满热汤面与煎饼的美食狂欢时光', scores: { foodie: 2, talk: 1 } },
          { text: '华灯初上、夜市大排档热闹开张的浪漫夜晚', scores: { night: 3, stroll: 1 } },
          { text: '阳光明媚的下午，逛完韩屋村顺道探访的文艺午后', scores: { stroll: 3 } },
          { text: '清晨早起感受水产拍卖活力与刚出笼年糕的早鸟时光', scores: { ocean: 2, smart: 2 } },
        ],
      },
      {
        id: 5,
        question: '结束市场之旅双手满满走出来时，你购物袋里的主角是？',
        options: [
          { text: '绿豆煎饼、麻药紫菜包饭、扁平饺子等街头小吃大礼包', scores: { foodie: 3, night: 1 } },
          { text: '丝巾大叔根据我的肤色亲自挑选搭配的真丝围巾', scores: { talk: 3, smart: 1 } },
          { text: '青年商城手工果酱、本地文创明信片等精致纪念品', scores: { stroll: 3 } },
          { text: '束草甜辣炸鸡、济州艾草年糕等当地代表特产礼盒', scores: { ocean: 3, smart: 2 } },
        ],
      },
      {
        id: 6,
        question: '如果要用一句话在朋友圈或日记里记录今天的市场之旅？',
        options: [
          { text: '“恨不得有两个胃……百年美食胡同彻底征服！”', scores: { foodie: 3 } },
          { text: '“被老板的幽默口才逗笑，不知不觉逛了两小时！充满人情味”', scores: { talk: 3 } },
          { text: '“传统与复古潮流并存的胡同，今天拍了100张人生照片 ✨”', scores: { stroll: 3 } },
          { text: '“在夜海与夜市灯火下享受的最佳本地旅行路线！”', scores: { night: 2, ocean: 2 } },
        ],
      },
    ],
    results: {
      foodie: {
        badge: '美食探险 × 活力型',
        title: '五感满足的百年美食胡同探险家',
        desc: '听到铁板滋滋声与油香就心跳加速的你，最爱在市场胡同里寻找正宗老字号美食！',
        matchReason: '拥有百年绿豆煎饼、生拌牛肉与麻药紫菜包饭胡同的【广藏市场】最适合你！',
      },
      talk: {
        badge: '热情互动 × 社交型',
        title: '沉醉于商人幽默口才的温情收集家',
        desc: '比起单纯买东西，你更珍视与商人们的欢声笑语和温暖的“添头”文化。',
        matchReason: '去【南大门市场】遇见3秒为你系好丝巾、逗笑全球游客的丝巾大叔吧！',
      },
      stroll: {
        badge: '漫步打卡 × 文艺型',
        title: '漫步百年胡同的浪漫生活家',
        desc: '喜欢在古老市场气息与年轻创意交融的街巷里慢慢踱步，发现专属拍照点与本地故事。',
        matchReason: '一楼热汤饭胡同与二楼青年商城工坊共存的【全州南部市场】定会狙击你的取向！',
      },
      night: {
        badge: '夜市巡礼 × 热情型',
        title: '星光下苏醒的夜市浪漫主义者',
        desc: '夜幕降临、温暖灯泡亮起时兴致最高的你，最爱热闹的晚风与特色街头小吃。',
        matchReason: '拥有韩国首个常设夜市与热腾腾福袋关东煮的【釜山富平罐头市场】等你来！',
      },
      ocean: {
        badge: '本地特产 × 旅行型',
        title: '拥抱海风的当地特产猎人',
        desc: '一定要把产地直供海鲜与特色名产装满双手才尽兴的旅行高手！',
        matchReason: '汇聚东海鲜活海产、铁锅炸鸡与鱿鱼米肠的【束草观光水产市场】是你的最佳目的地！',
      },
      smart: {
        badge: '精明购物 × 实用型',
        title: '发掘宝藏名物的实惠集市达人',
        desc: '擅长挑选优质特产与地道美食，绝不错过市场每个角落的宝藏店铺。',
        matchReason: '能一站式买齐海风艾草年糕、甘甜柑橘与黑猪肉小吃的【济州东门传统市场】最合适！',
      },
    },
  },
};
// 프랑스어·스페인어는 영어 번역본을 기본 폴백으로 공유하되 타이틀·배지를 현지화
window.IEUM_BTS_I18N.fr = window.IEUM_BTS_I18N.en;
window.IEUM_BTS_I18N.es = window.IEUM_BTS_I18N.en;

/* ---------- 추천 코스 다국어 ---------- */
window.IEUM_COURSES_I18N = {
  gwangjang: {
    en: {
      title: 'Gwangjang Market 100-Year Food Alley Top 4 Course',
      duration: 'Approx. 1 hr 30 min · 650m walk',
      stops: [
        { order: 1, name: 'Sunja’s Millstone Bindaetteok', tag: 'Must-Eat', desc: 'Crispy golden mung bean pancakes freshly ground on a millstone' },
        { order: 2, name: 'Original Mayak Gimbap Alley', tag: 'Iconic Snack', desc: 'Bite-sized mini gimbap dipped in tangy mustard sauce' },
        { order: 3, name: 'Gwangjang Yukhoe Alley', tag: 'Gourmet', desc: 'Fresh Korean beef tartare topped with sweet pear slices' },
        { order: 4, name: '2F Vintage & Hanbok Arcade', tag: 'Shopping', desc: 'Explore retro vintage clothing and traditional silk Hanbok' },
      ],
    },
    ja: {
      title: '広蔵市場 100年グルメ横丁 四天王コース',
      duration: '約1時間30分 · 徒歩650m',
      stops: [
        { order: 1, name: 'スンジャ石臼ピンデトッ', tag: '代表グルメ', desc: '石臼で挽いた緑豆を香ばしく焼き上げた緑豆チヂミ' },
        { order: 2, name: '元祖麻薬キンパ横丁', tag: '必須おやつ', desc: 'ツンとくるからしソースにつけて食べるミニキンパ' },
        { order: 3, name: '広蔵ユッケ姉妹横丁', tag: '老舗の味', desc: '新鮮な韓牛ユッケと甘い梨の絶妙なハーモニー' },
        { order: 4, name: '2階古着・韓服アーケード', tag: '見物コース', desc: '食後にレトロな古着と伝統シルク韓服を見物' },
      ],
    },
    zh: {
      title: '广藏市场百年美食胡同四大天王路线',
      duration: '约1小时30分 · 步行650米',
      stops: [
        { order: 1, name: '顺子家石磨绿豆煎饼', tag: '代表美食', desc: '石磨现磨绿豆煎出的外酥里嫩绿豆饼' },
        { order: 2, name: '元祖麻药紫菜包饭胡同', tag: '必吃小吃', desc: '蘸着微呛芥末酱汁一口一个的迷你紫菜包饭' },
        { order: 3, name: '广藏生拌牛肉胡同', tag: '老字号', desc: '新鲜韩牛生拌牛肉配甜脆梨丝的绝妙组合' },
        { order: 4, name: '二楼复古服饰·韩服商城', tag: '逛街消食', desc: '饱餐后逛逛复古潮流服饰与传统绸缎韩服' },
      ],
    },
  },
  namdaemun: {
    en: {
      title: 'Namdaemun Market Warmth & Banter Tour',
      duration: 'Approx. 2 hrs · 900m walk',
      stops: [
        { order: 1, name: 'Bldg C Scarf Master Stall', tag: 'Star Merchant', desc: 'Enjoy the 3-second scarf styling show and pick your scarf' },
        { order: 2, name: 'Braised Cutlassfish Alley', tag: 'Lunch Spot', desc: 'Spicy braised cutlassfish with radish in a retro pot' },
        { order: 3, name: 'Hand-cut Kalguksu Alley', tag: 'Generous Bonus', desc: 'Order noodle soup and get cold noodles & barley rice free' },
        { order: 4, name: 'Gate 2 Vegetable Hotteok', tag: 'Dessert', desc: 'Crispy pancake stuffed with savory glass noodles' },
      ],
    },
    ja: {
      title: '南大門市場 人情＆名物トークツアー',
      duration: '約2時間 · 徒歩900m',
      stops: [
        { order: 1, name: 'C棟スカーフおじさんの店', tag: '名物商人', desc: '3秒スカーフ結びショーと一緒に自分だけのスカーフ選び' },
        { order: 2, name: '太刀魚煮付け横丁', tag: 'ランチ', desc: '大根と一緒にピリ辛く煮込んだ太刀魚の煮付けと揚げ物' },
        { order: 3, name: '手打ちカルグクス横丁', tag: '市場の人情', desc: 'カルグクスを頼むと冷麺と麦ご飯がおまけで付いてくる横丁' },
        { order: 4, name: '会賢駅2番出口 野菜ホットク', tag: '締めおやつ', desc: 'チャプチェがたっぷり詰まった名物野菜ホットク' },
      ],
    },
    zh: {
      title: '南大门市场人情味与口才之旅',
      duration: '约2小时 · 步行900米',
      stops: [
        { order: 1, name: 'C栋丝巾大叔店铺', tag: '明星商人', desc: '观看3秒系丝巾表演，挑选最衬肤色的丝巾' },
        { order: 2, name: '南大门炖带鱼胡同', tag: '午餐推荐', desc: '小铝锅配白萝卜炖得香辣入味的炖带鱼与炸带鱼' },
        { order: 3, name: '手工刀削面胡同', tag: '市场人情', desc: '点一碗刀削面免费附赠冷面与大麦饭的实惠胡同' },
        { order: 4, name: '会贤站2号口蔬菜糖饼', tag: '饭后甜点', desc: '塞满杂菜粉丝、外酥里嫩的名物蔬菜糖饼' },
      ],
    },
  },
  sokcho: {
    en: {
      title: 'Sokcho Sea-Breeze & Sweet Crispy Chicken Course',
      duration: 'Approx. 1 hr 40 min · 700m walk',
      stops: [
        { order: 1, name: 'Cauldron Dakgangjeong Alley', tag: 'Specialty #1', desc: 'Tasting and packing crispy sweet-spicy chicken glazed in cauldron syrup' },
        { order: 2, name: 'Sokcho Squid Sundae & Abai Sundae', tag: 'East Sea Flavor', desc: 'Whole East Sea squid stuffed with vegetables and egg coating' },
        { order: 3, name: 'B1 Fresh Sashimi & Snow Crab Center', tag: 'Ocean Direct', desc: 'Seasonal raw fish and steamed snow crab fresh from Dongmyeong Port' },
        { order: 4, name: 'Makgeolli Bread & Corn Bread', tag: 'Souvenir', desc: 'Fluffy fermented rice-wine bread steamed warm on site' },
      ],
    },
    ja: {
      title: '束草の潮風＆タッカンジョン食べ歩きコース',
      duration: '約1時間40分 · 徒歩700m',
      stops: [
        { order: 1, name: 'タッカンジョン横丁', tag: '束草名物1位', desc: '大釜ソースで和えたサクサクのタッカンジョン試食＆お土産包装' },
        { order: 2, name: '束草イカスンデ＆アバイスンデ', tag: '東海の味', desc: '丸ごとのイカに野菜と春雨を詰めて卵衣で焼いた名物' },
        { order: 3, name: '地下1階 水産物・刺身センター', tag: '産地直送', desc: '東明港から直送された旬の刺身と紅ズワイガニの蒸し物' },
        { order: 4, name: 'マッコリパン＆トウモロコシパン', tag: 'おやつ', desc: 'ほのかに香ばしい発酵マッコリ蒸しパン' },
      ],
    },
    zh: {
      title: '束草海风与甜辣炸鸡打包路线',
      duration: '约1小时40分 · 步行700米',
      stops: [
        { order: 1, name: '束草炸鸡块胡同', tag: '必买名物', desc: '试吃并打包大铁锅麦芽糖秘制酱汁裹制的酥脆炸鸡块' },
        { order: 2, name: '束草鱿鱼米肠 & 阿爸米肠', tag: '东海风味', desc: '整只东海鱿鱼塞满蔬菜粉丝、裹蛋液香煎的地道美味' },
        { order: 3, name: '地下1层水产活鱼中心', tag: '产地直供', desc: '品尝东明港每日直供的当季生鱼片与清蒸红雪蟹' },
        { order: 4, name: '米酒发糕 & 玉米面包', tag: '伴手礼', desc: '刚出笼热气腾腾、散发淡淡米酒清香的松软发糕' },
      ],
    },
  },
  bupyeong: {
    en: {
      title: 'Busan Bupyeong Kkangtong Night Market Gourmet Tour',
      duration: 'Approx. 2 hrs · 800m walk',
      stops: [
        { order: 1, name: 'Original Kkangtong Yubu Pouch', tag: 'Warm Broth', desc: 'Fried tofu pouches stuffed with glass noodles in rich fish cake broth' },
        { order: 2, name: 'Busan Bibim Dangmyeon & Water Cake', tag: 'Local Only', desc: 'Busan-exclusive spicy glass noodles and chewy rice cake in broth' },
        { order: 3, name: 'Kkangtong Night Market Food Carts', tag: 'Night Highlight', desc: 'Opens at 19:30! Grilled lobster, rolled pork belly, and global street food' },
        { order: 4, name: 'Handmade Busan Fish Cake Bakery', tag: 'Gift Box', desc: 'Pick fresh-fried artisan fish cakes and vacuum-pack for travel' },
      ],
    },
    ja: {
      title: '釜山・富平カントン夜市 グルメ制覇コース',
      duration: '約2時間 · 徒歩800m',
      stops: [
        { order: 1, name: '元祖カントン油揚げ巾着', tag: '熱々スープ', desc: 'セリで結んだ油揚げ巾着と濃厚なおでんスープ' },
        { order: 2, name: '釜山ビビム春雨＆ムルトteok', tag: '釜山限定', desc: '釜山でしか味わえないピリ辛ビビム春雨とおでん出汁の餅' },
        { order: 3, name: 'カントン夜市 屋台レーン', tag: '夜市メイン', desc: '19:30オープン！鉄板サムギョプサル巻きや世界の屋台グルメ' },
        { order: 4, name: '釜山手作りおでんベーカリー', tag: 'お土産', desc: '揚げたての手作りおでんを選んで真空パック包装' },
      ],
    },
    zh: {
      title: '釜山富平罐头夜市美食全攻略',
      duration: '约2小时 · 步行800米',
      stops: [
        { order: 1, name: '元祖罐头豆腐福袋', tag: '浓郁高汤', desc: '水芹菜系口的油豆腐福袋配热腾腾的釜山鱼饼高汤' },
        { order: 2, name: '釜山拌粉条 & 鱼汤年糕', tag: '釜山限定', desc: '只有在釜山才能吃到的酸辣拌粉条与鱼饼汤年糕串' },
        { order: 3, name: '富平罐头夜市移动餐车街', tag: '夜市重头戏', desc: '19:30准时开市！铁板五花肉卷、烤龙虾与各国街头美食' },
        { order: 4, name: '釜山手工鱼饼工坊', tag: '伴手礼', desc: '像选面包一样挑选现炸手工鱼饼，支持真空打包带走' },
      ],
    },
  },
  dongmun: {
    en: {
      title: 'Jeju Dongmun Market Must-Visit Before Airport Course',
      duration: 'Approx. 1 hr 50 min · 750m walk',
      stops: [
        { order: 1, name: 'Hallasan Mugwort Omegi-tteok', tag: 'Jeju Gift #1', desc: 'Chewy mugwort rice cakes coated in whole red beans and Udo peanuts' },
        { order: 2, name: 'Gate 8 Night Market Black Pork Roll', tag: 'Fire Show', desc: 'Flambéed Jeju black pork belly rolls stuffed with cabbage and cheese' },
        { order: 3, name: 'Abalone Gimbap & Hairtail Sashimi', tag: 'Jeju Sea', desc: 'Rich abalone innards rice roll and silver hairtail sashimi platter' },
        { order: 4, name: 'Fresh Hallabong Tangerine Juice', tag: 'Refreshing', desc: '100% pure squeezed Jeju Hallabong juice in a cute bottle' },
      ],
    },
    ja: {
      title: '済州・東門在来市場 空港前の必須コース',
      duration: '約1時間50分 · 徒歩750m',
      stops: [
        { order: 1, name: '漢拏山よもぎオメギ餅横丁', tag: '済州土産1位', desc: '海よもぎの生地に粒あんと牛島ピーナッツをまぶしたオメギ餅' },
        { order: 2, name: '8番ゲート夜市 黒豚鉄板焼き', tag: 'ファイヤーショー', desc: '華麗な炎のショーと一緒に楽しむ黒豚ロール＆エビ焼き' },
        { order: 3, name: 'アワビキンパ＆太刀魚刺身', tag: '済州の海', desc: '香ばしいアワビ内臓ご飯キンパと銀色に輝く太刀魚の刺身' },
        { order: 4, name: '生搾りハンラボンジュース＆みかん', tag: '爽やか締め', desc: 'トルハルバンボトルに入った100%生搾りハンラボンジュース' },
      ],
    },
    zh: {
      title: '济州东门市场去机场前必逛路线',
      duration: '约1小时50分 · 步行750米',
      stops: [
        { order: 1, name: '汉拿山海风艾草年糕街', tag: '济州伴手礼首选', desc: '海风艾草糯米团裹满红豆沙与牛岛花生的地道年糕' },
        { order: 2, name: '8号门夜市黑猪肉铁板卷', tag: '火焰秀美食', desc: '伴随华丽火焰表演的济州黑猪肉蔬菜卷与芝士烤虾' },
        { order: 3, name: '济州鲍鱼紫菜包饭 & 带鱼生鱼片', tag: '济州海味', desc: '浓郁鲍鱼内脏炒饭包饭配鲜甜银带鱼生鱼片拼盘' },
        { order: 4, name: '鲜榨汉拿峰橘子汁', tag: '清爽收尾', desc: '装在石头爷爷瓶子里的100%鲜榨汉拿峰柑橘汁' },
      ],
    },
  },
};

/* ---------- 시장 이벤트 다국어 ---------- */
window.IEUM_EVENTS_I18N = {
  "ev_1": {
    "en": {
      "marketName": "Bupyeong Kkangtong Market",
      "title": "Bupyeong Night Market Moonlight Gourmet Week",
      "period": "Daily · 19:30 ~ 24:00",
      "badge": "Ongoing",
      "benefit": "10% off at night market stalls with Onnuri Voucher + free stamp tour souvenir"
    },
    "ja": {
      "marketName": "富平カントン市場",
      "title": "富平カントン夜市 ムーンライト美食週間",
      "period": "常時開催 · 毎日 19:30 ~ 24:00",
      "badge": "開催中",
      "benefit": "オンヌリ商品券決済で提携屋台10%割引＆スタンプツアー記念品贈呈"
    },
    "zh": {
      "marketName": "富平罐头市场",
      "title": "富平罐头夜市月光美食周",
      "period": "常设运营 · 每日 19:30 ~ 24:00",
      "badge": "进行中",
      "benefit": "使用温努里商品券支付享合作摊位9折优惠，并赠集章纪念品"
    },
    "fr": {
      "marketName": "Marché Bupyeong Kkangtong",
      "title": "Semaine gourmande nocturne au clair de lune",
      "period": "Tous les jours · 19h30 ~ 24h00",
      "badge": "En cours",
      "benefit": "10% de réduction sur les stands partenaires avec bon Onnuri + cadeau souvenir"
    },
    "es": {
      "marketName": "Mercado Bupyeong Kkangtong",
      "title": "Semana gourmet nocturna bajo la luna",
      "period": "Diario · 19:30 ~ 24:00",
      "badge": "En curso",
      "benefit": "10% de descuento en puestos participantes con cupón Onnuri + obsequio de recuerdo"
    }
  },
  "ev_2": {
    "en": {
      "marketName": "Gwangjang Market",
      "title": "Gwangjang 120th Anniversary Food & Hanbok Festival",
      "period": "Every Fri & Sat · 11:00 ~ 20:00",
      "badge": "Popular",
      "benefit": "Free bonus bites for visitors wearing Hanbok + Multilingual tourist help desk"
    },
    "ja": {
      "marketName": "広蔵市場",
      "title": "広蔵市場120周年 伝統グルメ＆韓服フェスティバル",
      "period": "毎週金・土 11:00 ~ 20:00",
      "badge": "人気祭り",
      "benefit": "韓服着用でグルメ横丁おまけ贈呈・外国人多言語案内ブース運営"
    },
    "zh": {
      "marketName": "广藏市场",
      "title": "广藏市场120周年传统美食与韩服庆典",
      "period": "每周五·周六 11:00 ~ 20:00",
      "badge": "人气庆典",
      "benefit": "穿韩服到访享美食胡同赠品 · 设外国游客多语言咨询台"
    },
    "fr": {
      "marketName": "Marché de Gwangjang",
      "title": "120e anniversaire : Festival des saveurs & du Hanbok",
      "period": "Chaque ven & sam · 11h00 ~ 20h00",
      "badge": "Populaire",
      "benefit": "Dégustations offertes aux visiteurs en Hanbok + Point d'accueil multilingue"
    },
    "es": {
      "marketName": "Mercado de Gwangjang",
      "title": "120.º Aniversario: Fiesta del Hanbok y comida tradicional",
      "period": "Viernes y sábados · 11:00 ~ 20:00",
      "badge": "Popular",
      "benefit": "Bocados de regalo para visitantes con Hanbok + Puesto de atención turística multilingüe"
    }
  },
  "ev_3": {
    "en": {
      "marketName": "Daegu Seomun Market",
      "title": "Seomun Night Market Busking & Youth Night Festa",
      "period": "Fri · Sat · Sun 19:00 ~ 22:30",
      "badge": "Weekend",
      "benefit": "Live indie band concerts on main stage + Free eco-bag for stamp visitors"
    },
    "ja": {
      "marketName": "大邱西門市場",
      "title": "西門夜市バスキング＆青年夜食フェスタ",
      "period": "毎週金・土・日 19:00 ~ 22:30",
      "badge": "週末行事",
      "benefit": "中央ステージでインディーズバンド公演＆スタンプ認証訪問客にエコバッグ贈呈"
    },
    "zh": {
      "marketName": "大邱西门市场",
      "title": "西门夜市街头演出 & 青年夜宵嘉年华",
      "period": "每周五·六·日 19:00 ~ 22:30",
      "badge": "周末活动",
      "benefit": "中央舞台独立乐队现场演出，集章打卡游客获赠环保袋"
    },
    "fr": {
      "marketName": "Marché Seomun de Daegu",
      "title": "Fête nocturne jeunesse & concerts au marché de Seomun",
      "period": "Chaque ven, sam, dim · 19h00 ~ 22h30",
      "badge": "Week-end",
      "benefit": "Concerts live sur scène + Sac en tissu offert aux visiteurs du carnet de tampons"
    },
    "es": {
      "marketName": "Mercado Seomun de Daegu",
      "title": "Festival de música indie y comida callejera nocturna de Seomun",
      "period": "Viernes, sábados y domingos · 19:00 ~ 22:30",
      "badge": "Fin de semana",
      "benefit": "Conciertos de bandas indie en vivo + Bolsa ecológica de regalo para visitantes"
    }
  },
  "ev_4": {
    "en": {
      "marketName": "Dongmun Traditional Market",
      "title": "Jeju Fresh Tangerine & Seafood Payback Fair",
      "period": "Until end of month · 09:00 ~ 21:00",
      "badge": "Payback",
      "benefit": "Up to 30% instant voucher payback when spending 30,000 KRW+ on local seafood & tangerines"
    },
    "ja": {
      "marketName": "東門在来市場",
      "title": "済州みかん＆海産物ペイバック市",
      "period": "今月末まで · 09:00 ~ 21:00",
      "badge": "還元祭",
      "benefit": "国内産海産物・みかん3万ウォン以上購入時、最大30%現場還付"
    },
    "zh": {
      "marketName": "济州东门传统市场",
      "title": "济州新柑橘 & 海产返现集市",
      "period": "截至本月底 · 09:00 ~ 21:00",
      "badge": "返现福利",
      "benefit": "购买满3万韩元本地海鲜或柑橘，现场最高返还30%商品券"
    },
    "fr": {
      "marketName": "Marché traditionnel Dongmun de Jeju",
      "title": "Foire de remboursement mandarines & poissons de Jeju",
      "period": "Jusqu'à la fin du mois · 09h00 ~ 21h00",
      "badge": "Remboursement",
      "benefit": "Jusqu'à 30% de remboursement immédiat pour 30 000 KRW+ d'achats locaux"
    },
    "es": {
      "marketName": "Mercado Tradicional Dongmun de Jeju",
      "title": "Feria de reintegro en mandarinas y pescado de Jeju",
      "period": "Hasta fin de mes · 09:00 ~ 21:00",
      "badge": "Reintegro",
      "benefit": "Hasta 30% de devolución inmediata por compras superiores a 30.000 KRW"
    }
  }
};

/* ---------- F4. 실시간 전통시장 뉴스 피드 다국어 (6개 언어) ---------- */
window.IEUM_FEED_I18N = {
  "post_1": {
    "en": {
      "postedAt": "2 hours ago",
      "caption": "Finally met the viral Scarf Uncle at Namdaemun Market in person! 🤣🧣 His hilarious banter had everyone laughing, and the scarf color he picked was absolutely perfect! #TraditionalMarket #NamdaemunMarket #ScarfUncle #KoreanStreetVibe"
    },
    "ja": {
      "postedAt": "2時間前",
      "caption": "SNSで超話題の南大門市場「スカーフのおじさん」に実際会ってきました！🤣🧣 ツンデレな口調とおもしろトークに大爆笑。見立ててくれたスカーフの色が完璧すぎて感動！ #伝統市場 #南大門市場 #スカーフおじさん #人情市場"
    },
    "zh": {
      "postedAt": "2小时前",
      "caption": "终于见到了社交网络上超火的南大门围巾大叔本人！🤣🧣 嘴硬心软的幽默话术让人笑弯了腰，大叔给选的围巾颜色也太搭了吧！ #传统市场 #南大门市场 #围巾大叔 #市井人情"
    },
    "fr": {
      "postedAt": "Il y a 2 heures",
      "caption": "Rencontre en vrai avec le célèbre « Tonton Foulard » de Namdaemun ! 🤣🧣 Son humour piquant et ses réparties nous ont fait mourir de rire, et la couleur de foulard qu'il a choisie est juste parfaite ! #MarcheTraditionnel #Namdaemun #TontonFoulard #Seoul"
    },
    "es": {
      "postedAt": "Hace 2 horas",
      "caption": "¡Por fin conocí en persona al famoso «Tío de los Pañuelos» de Namdaemun! 🤣🧣 ¡Su humor y sus bromas nos hicieron reír sin parar, y el pañuelo que me eligió me queda increíble! #MercadoTradicional #MercadoNamdaemun #TioDeLosPanuelos #Seul"
    }
  },
  "post_2": {
    "en": {
      "postedAt": "5 hours ago",
      "caption": "Conquering Gwangjang Market’s Top 3 food spots 🌧️🥞 Sizzling mung bean pancakes at Sunhee’s, fresh beef tartare at 40-yr Yukhoe Sisters, and warm twisted donuts at North Gate 2! #TraditionalMarket #GwangjangMarket #Bindaetteok #Yukhoe"
    },
    "ja": {
      "postedAt": "5時間前",
      "caption": "広蔵市場の3大名物完全制覇 🌧️🥞 スニネ・ピンデトックでサクサクの緑豆チヂミと肉団子、40年伝統のユッケチャメチッ、北2門のもち米クァベギまで完璧なグルメコース！ #伝統市場 #広蔵市場 #ピンデトック #ユッケ"
    },
    "zh": {
      "postedAt": "5小时前",
      "caption": "打卡广藏市场三大必吃招牌美食 🌧️🥞 顺姬家的香酥绿豆煎饼与肉丸、传承40年的肉脍姐妹家生牛肉，再加上北2门排队大麻花，完美的美味路线！ #传统市场 #广藏市场 #绿豆煎饼 #生牛肉"
    },
    "fr": {
      "postedAt": "Il y a 5 heures",
      "caption": "Le grand chelem des 3 spécialités du marché de Gwangjang 🌧️🥞 Galette de haricots mungo chez Sunhee, tartare de bœuf chez les Sœurs Yukhoe, et beignet torsadé tout chaud à la porte Nord 2 ! #MarcheTraditionnel #Gwangjang #StreetFood #Coree"
    },
    "es": {
      "postedAt": "Hace 5 horas",
      "caption": "¡Ruta completa por las 3 joyas culinarias de Gwangjang! 🌧️🥞 Tortitas crujientes Bindaetteok en Sunhee, tartar fresco de ternera Yukhoe y lazo frito calentito en la puerta Norte 2. #MercadoTradicional #Gwangjang #ComidaCallejera #Seul"
    }
  },
  "post_3": {
    "en": {
      "postedAt": "Yesterday",
      "caption": "At Sokcho Tourist & Fishery Market, leaving with both hands full is a must! 🍗🦑 Famous 40-yr Manseok sweet crispy chicken, flounder sikhae tastings at the salted seafood alley, and fresh sashimi! #TraditionalMarket #SokchoMarket #Dakgangjeong"
    },
    "ja": {
      "postedAt": "昨日",
      "caption": "K-観光マーケット2期・束草観光水産市場に来たら両手いっぱいに買うのがお約束 🍗🦑 40年の名声・万石タッカンジョンに、塩辛通りでカレイのシッケを試食、地下市場の新鮮な活魚刺身まで最高！ #伝統市場 #束草観光水産市場 #タッカンジョン"
    },
    "zh": {
      "postedAt": "昨天",
      "caption": "来到入选K-观光市场的束草观光水产市场，两手提满战利品才是标配 🍗🦑 40年招牌万石甜辣炸鸡块、海鲜酱特色街免费品尝鲽鱼酱菜，还有地下水产街的生猛活鱼刺身！ #传统市场 #束草观光水产市场 #万石炸鸡块"
    },
    "fr": {
      "postedAt": "Hier",
      "caption": "Au marché aux poissons de Sokcho, impossible de repartir les mains vides ! 🍗🦑 Célèbre poulet frit caramélisé Manseok, dégustations dans l'allée des fruits de mer salés et sashimi extra frais au sous-sol ! #MarcheTraditionnel #Sokcho #GastronomieCoreenne"
    },
    "es": {
      "postedAt": "Ayer",
      "caption": "¡Al visitar el mercado pesquero de Sokcho es obligatorio salir cargado de bolsas! 🍗🦑 El legendario pollo frito Manseok de 40 años, degustación de pescados marinados y sashimi fresquísimo. #MercadoTradicional #Sokcho #PolloCrujiente"
    }
  },
  "post_4": {
    "en": {
      "postedAt": "2 days ago",
      "caption": "Busan Bupyeong Kkangtong Market is even better at night 🏮🍢 Radish-broth spicy rice cake at Lee-gane, flame-grilled octopus legs at Kkui-Kkui, and the vibrant night market at 7:30 PM! #TraditionalMarket #BupyeongMarket #BusanNightMarket"
    },
    "ja": {
      "postedAt": "2日前",
      "caption": "昼よりも夜がもっと楽しい釜山・富平カントン市場 🏮🍢 大根だしで煮込んだ三大天王イガネ・トッポッキに、クイクイ乾物のタコ足直火焼き、夜7時半からの夜市まで満喫！ #伝統市場 #富平カントン市場 #釜山夜市"
    },
    "zh": {
      "postedAt": "2天前",
      "caption": "比白天更有魅力的釜山富平罐头市场 🏮🍢 纯萝卜汁熬煮的李家辣炒年糕、现烤大章鱼足、加上晚上7点半热火朝天的夜市，氛围感直接拉满！ #传统市场 #富平罐头市场 #釜山夜市"
    },
    "fr": {
      "postedAt": "Il y a 2 jours",
      "caption": "Encore plus magique la nuit : le marché Bupyeong Kkangtong de Busan 🏮🍢 Tteokbokki cuit dans le jus de radis chez Lee-gane, poulpe grillé à la flamme et ouverture du marché nocturne à 19h30 ! #MarcheTraditionnel #Busan #MarcheDeNuit"
    },
    "es": {
      "postedAt": "Hace 2 días",
      "caption": "¡Mucho más animado de noche que de día! El mercado Bupyeong Kkangtong de Busan 🏮🍢 Tteokbokki cocinado en caldo de rábano en Lee-gane, pulpo asado al fuego y mercado nocturno a las 19:30. #MercadoTradicional #Busan #MercadoNocturno"
    }
  },
  "post_5": {
    "en": {
      "postedAt": "3 days ago",
      "caption": "A comforting warm bowl of Kaljebi (hand-cut noodles + dough flakes) at Myeongsin Son-Kalguksu in Daegu Seomun Market's noodle alley 🍜🥟 Crispy flat dumplings on the side and night market fun! #TraditionalMarket #SeomunMarket #Kalguksu #Daegu"
    },
    "ja": {
      "postedAt": "3日前",
      "caption": "大邱・西門市場のカルグクス名物通り「ミョンシン手打ちカルグクス」で手打ち麺とすいとんが合体したカルジェビを一杯 🍜🥟 ペッタンコ餃子を添えて、夜は西門夜市へ！ #伝統市場 #西門市場 #手打ち麺 #大邱グルメ"
    },
    "zh": {
      "postedAt": "3天前",
      "caption": "在大邱西门市场著名面条街【明新手工刀切面】来上一大碗刀切面与滑嫩面片结合的双拼面 🍜🥟 再配上一份大邱特色扁饺子，周末晚上还有热闹的西门夜市！ #传统市场 #大邱西门市场 #手工刀切面"
    },
    "fr": {
      "postedAt": "Il y a 3 jours",
      "caption": "Un bol réconfortant de Kaljebi (nouilles artisanales et flocons de pâte) chez Myeongsin au marché Seomun de Daegu 🍜🥟 Accompagné de raviolis plats et visite du marché de nuit en soirée ! #MarcheTraditionnel #SeomunDaegu #NouillesArtisanales"
    },
    "es": {
      "postedAt": "Hace 3 días",
      "caption": "Un tazón reconfortante de Kaljebi (fideos caseros y masa pellizcada) en Myeongsin en el mercado Seomun de Daegu 🍜🥟 Acompañado de empanadillas planas y ambiente nocturno. #MercadoTradicional #MercadoSeomun #FideosCaseros"
    }
  },
  "post_6": {
    "en": {
      "postedAt": "4 days ago",
      "caption": "Must-visit before heading to Jeju Airport: Dongmun Traditional Market 🍊🐟 Sent home a box of red bean, black sesame & tangerine Omegi rice cakes, and packed fresh Jeju silver hairtail! #TraditionalMarket #DongmunMarket #JejuTrip #OmegiTteok"
    },
    "ja": {
      "postedAt": "4日前",
      "caption": "済州空港に向かう前の必須コース・東門在来市場 🍊🐟 伝統のオメギ餅屋で小豆・黒胡麻・みかん餅の宅配を頼み、ソンチャン水産で済州の太刀魚と甘鯛もゲット！ #伝統市場 #東門在来市場 #オメギトック #済州旅行"
    },
    "zh": {
      "postedAt": "4天前",
      "caption": "去济州机场前的必打卡站东门传统市场 🍊🐟 在老字号年糕铺把红豆、黑芝麻、柑橘风味的偶米基年糕快递回家，再去成昌水产选购济州银带鱼和甘鲷！ #传统市场 #东门传统市场 #济州偶米基年糕 #济州之旅"
    },
    "fr": {
      "postedAt": "Il y a 4 jours",
      "caption": "Étape incontournable avant l'aéroport de Jeju : le marché traditionnel Dongmun 🍊🐟 Envoi de gâteaux de riz Omegi aux haricots rouges et mandarine, et achat de sabre argenté extra frais ! #MarcheTraditionnel #Jeju #OmegiTteok #VoyageCoree"
    },
    "es": {
      "postedAt": "Hace 4 días",
      "caption": "Parada obligatoria antes de ir al aeropuerto de Jeju: el mercado tradicional Dongmun 🍊🐟 Envío de pasteles de arroz Omegi de judía roja y mandarina, ¡y pez sable fresco de Jeju comprado! #MercadoTradicional #MercadoDongmun #ViajeAJeju"
    }
  }
};

/* ---------- 전국 1,403개 일반 시장 데이터 자동 번역 헬퍼 ---------- */
window.IEUM_TRANSLATE_HELPERS = (() => {
  const ITEM_MAP = {
    '농산물': { en: 'Produce', ja: '農産物', zh: '农产品', fr: 'Produits agricoles', es: 'Productos agrícolas' },
    '축산물': { en: 'Meat & Livestock', ja: '畜産物', zh: '畜产品', fr: 'Viandes', es: 'Carnes' },
    '수산물': { en: 'Seafood', ja: '水産物', zh: '水产品', fr: 'Fruits de mer', es: 'Mariscos' },
    '가공식품': { en: 'Processed Foods', ja: '加工食品', zh: '加工食品', fr: 'Aliments transformés', es: 'Alimentos procesados' },
    '의류': { en: 'Clothing', ja: '衣類', zh: '服装', fr: 'Vêtements', es: 'Ropa' },
    '신발': { en: 'Footwear', ja: '靴', zh: '鞋类', fr: 'Chaussures', es: 'Calzado' },
    '가정용품': { en: 'Household Goods', ja: '家庭用品', zh: '家居用品', fr: 'Articles ménagers', es: 'Hogar' },
    '음식점': { en: 'Dining & Street Food', ja: '飲食店・屋台', zh: '餐饮美食', fr: 'Restaurants', es: 'Restaurantes' },
    '기타소매업': { en: 'General Retail', ja: 'その他小売', zh: '综合零售', fr: 'Commerce général', es: 'Comercio general' },
    '근린생활서비스': { en: 'Local Services', ja: '生活サービス', zh: '便民服务', fr: 'Services de proximité', es: 'Servicios locales' },
    '농수축산물': { en: 'Fresh Produce, Meat & Seafood', ja: '農水畜産物', zh: '农水畜产', fr: 'Produits frais', es: 'Productos frescos' },
    '생활잡화': { en: 'Daily Goods', ja: '生活雑貨', zh: '生活杂货', fr: 'Articles du quotidien', es: 'Artículos diarios' },
  };

  function translateSido(sido, lang) {
    return window.IEUM_SIDO_NAMES[sido]?.[lang] || sido;
  }

  function translateFood(foodStr, lang) {
    if (lang === 'ko' || !foodStr) return foodStr;
    return foodStr.split(/\s*·\s*/).map((part) => {
      const p = part.trim();
      if (ITEM_MAP[p]?.[lang]) return ITEM_MAP[p][lang];
      for (const [k, v] of Object.entries(ITEM_MAP)) {
        if (p.includes(k) && v[lang]) return v[lang];
      }
      return p;
    }).join(' · ');
  }

  function translateHours(m, lang) {
    if (lang === 'ko') return m.hours;
    const isDaily = !m.cycle || m.cycle === '매일';
    if (lang === 'en') return isDaily ? '09:00 ~ 21:00 (Varies by stall)' : `5-Day Market (${m.cycle}) · Varies by stall`;
    if (lang === 'ja') return isDaily ? '09:00 ~ 21:00 (店舗により異なる)' : `定期市 (${m.cycle}) · 店舗により異なる`;
    if (lang === 'zh') return isDaily ? '09:00 ~ 21:00 (各店铺不同)' : `定期集市 (${m.cycle}) · 各店铺不同`;
    if (lang === 'fr') return isDaily ? '09h00 ~ 21h00 (Selon boutique)' : `Marché périodique (${m.cycle})`;
    if (lang === 'es') return isDaily ? '09:00 ~ 21:00 (Según puesto)' : `Mercado periódico (${m.cycle})`;
    return m.hours;
  }

  function translateClosed(m, lang) {
    if (lang === 'ko') return m.closed;
    if (lang === 'en') return 'Open year-round (Varies by stall)';
    if (lang === 'ja') return '年中無休 (一部店舗により異なる)';
    if (lang === 'zh') return '全年无休 (部分店铺不同)';
    if (lang === 'fr') return 'Ouvert toute l’année (Selon stand)';
    if (lang === 'es') return 'Abierto todo el año (Según puesto)';
    return m.closed;
  }

  function translateGenericIntro(m, lang) {
    const sName = translateSido(m.sido, lang);
    const fText = translateFood(m.food, lang);
    const stCnt = m.stores ? m.stores : 80;
    if (lang === 'en') return `A welcoming traditional market in ${sName} with around ${stCnt} stalls offering ${fText} and warm local hospitality.`;
    if (lang === 'ja') return `${sName}地域で親しまれている伝統市場。約${stCnt}店舗で${fText}など多彩な品目と温かい人情に出会えます。`;
    if (lang === 'zh') return `位于${sName}地区的传统市场，约有${stCnt}家商铺，提供${fText}等丰富商品与地道风情。`;
    if (lang === 'fr') return `Marché traditionnel chaleureux situé à ${sName} comptant environ ${stCnt} étals (${fText}).`;
    if (lang === 'es') return `Acogedor mercado tradicional en ${sName} con unos ${stCnt} puestos de ${fText} y ambiente local.`;
    return m.intro;
  }

  function formatMarketForLang(m, lang) {
    const tr = window.IEUM_MARKET_I18N?.[m.id]?.[lang];
    if (lang === 'ko') {
      return {
        label: m.name,
        title: m.name,
        subTitle: m.nameEn || '',
        region: m.region,
        intro: m.intro,
        hours: m.hours,
        closed: m.closed,
        food: m.food,
      };
    }
    const sName = translateSido(m.sido, lang);
    return {
      label: tr?.label || m.nameEn || m.name,
      title: tr?.full || tr?.label || m.nameEn || `${m.name} (${sName})`,
      subTitle: `${m.name}${m.nameEn ? ` · ${m.nameEn}` : ''}`,
      region: tr?.region || `${sName} · ${m.region}`,
      intro: tr?.intro || translateGenericIntro(m, lang),
      hours: translateHours(m, lang),
      closed: translateClosed(m, lang),
      food: tr?.food || translateFood(m.food, lang),
    };
  }

  return { translateSido, translateFood, formatMarketForLang };
})();
