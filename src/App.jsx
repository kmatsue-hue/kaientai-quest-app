import React, { useState, useEffect, useRef } from 'react';

// --- ドット絵データ ---
const CUTE_CHARACTER_PIXELS = [
  ".......BBBBBB.......",
  "......BHHHHHHB......",
  ".....BHHHHHHHHB.....",
  "....BHHHHHHHHHHB....",
  "....BHSSSSSSSSHB....",
  "...BHSEESSSSEESHB...",
  "...BHSEESSSSEESHB...",
  "...BHSEESSSSEESHB...",
  "...BHSEESSSSEESHB...",
  "...BHSSSWWWWWWSSB...",
  "...BCCCCCCCCCCCCB...",
  "..BCCXXXXXXXXXXCCB..",
  "..BCXXXXXXXXXXXXCB..",
  "..BCXXXXCCCCXXXXCB..",
  "..BCXXXXCCCCXXXXCB..",
  "...BKKKKKKKKKKKKB...",
  "...BK..KK....KK.B...",
  "...BK..KK....KK.B...",
  "...BB..KK....KKBB...",
  "....BB........BB....",
];

const PIXEL_ARTS = {
  hero: {
    colors: { '.': 'transparent', 'B': '#0f172a', 'H': '#fb7185', 'S': '#f7dc7d', 'E': '#111827', 'I': '#f8fafc', 'W': '#ffffff', 'P': '#fda4af', 'M': '#be123c', 'C': '#3b82f6', 'X': '#93c5fd', 'K': '#64748b' },
    pixels: CUTE_CHARACTER_PIXELS
  },
  mage: {
    colors: { '.': 'transparent', 'B': '#0f172a', 'H': '#c084fc', 'S': '#f7dc7d', 'E': '#111827', 'I': '#f8fafc', 'W': '#ffffff', 'P': '#f9a8d4', 'M': '#be123c', 'C': '#ec4899', 'X': '#d8b4fe', 'K': '#64748b' },
    pixels: CUTE_CHARACTER_PIXELS
  },
  merchant: {
    colors: { '.': 'transparent', 'B': '#0f172a', 'H': '#f59e0b', 'S': '#f7dc7d', 'E': '#111827', 'I': '#f8fafc', 'W': '#ffffff', 'P': '#fdba74', 'M': '#be123c', 'C': '#22c55e', 'X': '#86efac', 'K': '#64748b' },
    pixels: CUTE_CHARACTER_PIXELS
  },
  fighter: {
    colors: { '.': 'transparent', 'B': '#0f172a', 'H': '#334155', 'S': '#f7dc7d', 'E': '#111827', 'I': '#f8fafc', 'W': '#ffffff', 'P': '#fda4af', 'M': '#be123c', 'C': '#ef4444', 'X': '#fca5a5', 'K': '#64748b' },
    pixels: CUTE_CHARACTER_PIXELS
  },
  priest: {
    colors: { '.': 'transparent', 'B': '#0f172a', 'H': '#facc15', 'S': '#f7dc7d', 'E': '#111827', 'I': '#f8fafc', 'W': '#ffffff', 'P': '#fda4af', 'M': '#be123c', 'C': '#10b981', 'X': '#a7f3d0', 'K': '#94a3b8' },
    pixels: CUTE_CHARACTER_PIXELS
  },
  thief: {
    colors: { '.': 'transparent', 'B': '#0f172a', 'H': '#38bdf8', 'S': '#f7dc7d', 'E': '#111827', 'I': '#f8fafc', 'W': '#ffffff', 'P': '#fda4af', 'M': '#be123c', 'C': '#475569', 'X': '#cbd5e1', 'K': '#64748b' },
    pixels: CUTE_CHARACTER_PIXELS
  }
};

const CLASS_FEATURE_OVERLAYS = {
  hero: [
    { x: 7, y: 4, w: 6, h: 1, color: '#cbd5e1' },
    { x: 8, y: 3, w: 4, h: 1, color: '#94a3b8' },
    { x: 5, y: 11, w: 10, h: 3, color: '#cbd5e1' },
    { x: 6, y: 11, w: 8, h: 1, color: '#e2e8f0' },
    { x: 9, y: 12, w: 2, h: 3, color: '#475569' },
    { x: 16, y: 9, w: 1, h: 7, color: '#e5e7eb' },
    { x: 15, y: 11, w: 3, h: 1, color: '#9ca3af' },
    { x: 16, y: 15, w: 1, h: 2, color: '#f59e0b' },
  ],
  mage: [
    { x: 6, y: 0, w: 8, h: 1, color: '#5b21b6' },
    { x: 5, y: 1, w: 10, h: 2, color: '#7c3aed' },
    { x: 4, y: 3, w: 12, h: 2, color: '#6d28d9' },
    { x: 11, y: 1, w: 1, h: 1, color: '#fde68a' },
    { x: 2, y: 8, w: 1, h: 8, color: '#cbd5e1' },
    { x: 1, y: 7, w: 3, h: 2, color: '#a78bfa' },
    { x: 2, y: 7, w: 1, h: 1, color: '#fde68a' },
  ],
  merchant: [
    { x: 4, y: 4, w: 12, h: 1, color: '#b45309' },
    { x: 5, y: 3, w: 10, h: 1, color: '#f59e0b' },
    { x: 6, y: 2, w: 8, h: 1, color: '#fbbf24' },
    { x: 2, y: 10, w: 3, h: 6, color: '#7c4b22' },
    { x: 3, y: 11, w: 1, h: 1, color: '#fde68a' },
    { x: 2, y: 15, w: 3, h: 1, color: '#5b341c' },
    { x: 7, y: 9, w: 1, h: 6, color: '#f59e0b' },
    { x: 8, y: 10, w: 4, h: 2, color: '#fde68a' },
  ],
  fighter: [
    { x: 3, y: 4, w: 14, h: 1, color: '#dc2626' },
    { x: 2, y: 4, w: 1, h: 2, color: '#fca5a5' },
    { x: 17, y: 4, w: 1, h: 2, color: '#fca5a5' },
    { x: 4, y: 12, w: 3, h: 2, color: '#9ca3af' },
    { x: 13, y: 12, w: 3, h: 2, color: '#9ca3af' },
    { x: 8, y: 11, w: 4, h: 1, color: '#ef4444' },
  ],
  priest: [
    { x: 4, y: 3, w: 12, h: 3, color: '#e2e8f0' },
    { x: 3, y: 5, w: 2, h: 6, color: '#cbd5e1' },
    { x: 15, y: 5, w: 2, h: 6, color: '#cbd5e1' },
    { x: 9, y: 10, w: 2, h: 5, color: '#f8fafc' },
    { x: 8, y: 12, w: 4, h: 1, color: '#facc15' },
    { x: 9, y: 11, w: 2, h: 3, color: '#facc15' },
    { x: 1, y: 8, w: 1, h: 8, color: '#d1d5db' },
    { x: 0, y: 9, w: 3, h: 1, color: '#fde68a' },
  ],
  thief: [
    { x: 3, y: 3, w: 14, h: 2, color: '#1f2937' },
    { x: 4, y: 5, w: 12, h: 1, color: '#334155' },
    { x: 4, y: 8, w: 12, h: 2, color: '#0f172a' },
    { x: 2, y: 9, w: 2, h: 5, color: '#334155' },
    { x: 16, y: 9, w: 2, h: 5, color: '#334155' },
    { x: 9, y: 9, w: 2, h: 1, color: '#475569' },
    { x: 17, y: 11, w: 1, h: 6, color: '#e5e7eb' },
    { x: 16, y: 14, w: 3, h: 1, color: '#94a3b8' },
  ],
};

const TREASURE_VAULT_ART = {
  colors: {
    '.': 'transparent',
    'B': '#111827',
    'S': '#6b7280',
    'L': '#9ca3af',
    'C': '#8b5e34',
    'G': '#f59e0b',
    'E': '#34d399',
    'W': '#f8fafc',
  },
  pixels: [
    "....BBBBBBBBBBBBBBBBBBBB....",
    "...BSSSSSSSSSSSSSSSSSSSSB...",
    "..BSSSSSSSSSSSSSSSSSSSSSSB..",
    "..BSSSSSSBBBBBBBBSSSSSSSSB..",
    "..BSSSSSSBLLLLLLBSSSSSSSSB..",
    "..BSSSSSSBLSGGSLBSSSSSSSSB..",
    "..BSSSSSSBLSCCSLBSSSSSSSSB..",
    "..BSSSSSSBLLLLLLBSSSSSSSSB..",
    "..BSSSSSSSSSSSSSSSSSSSSSSB..",
    "..BSSCCCCCCSSGGEESSCCCCSSB..",
    "..BSSCGGGGCSSWWSSCGGGGCSSB..",
    "..BSSCCCCCCSSGGSSCCCCCCSSB..",
    "..BSSSSSSSSSSSSSSSSSSSSSSB..",
    "...BSSSSSSSSSSSSSSSSSSSSB...",
    "....BBBBBBBBBBBBBBBBBBBB....",
  ],
};

const ACTION_BADGE_ARTS = {
  contract: {
    colors: { '.': 'transparent', 'B': '#111827', 'Y': '#facc15', 'W': '#fef9c3' },
    pixels: [
      "....YYYY....",
      "...YWWWWY...",
      "..YYWYYWYY..",
      "..YWWWWWWY..",
      ".YWWYYYYWWY.",
      ".YWWWWWWWWY.",
      ".BBBBBBBBBB.",
      ".BYYYYYYYYB.",
      ".BYYYYYYYYB.",
      ".BWWWWWWWWB.",
      ".BBBBBBBBBB.",
      "............"
    ]
  },
  estimate: {
    colors: { '.': 'transparent', 'B': '#111827', 'P': '#c2410c', 'Y': '#fef08a', 'W': '#ffffff' },
    pixels: [
      "..PPPPPPPP..",
      ".PYYYYYYYYP.",
      ".PYWWWWWWYP.",
      ".PYWWWWWWYP.",
      ".PYWWWWWWYP.",
      ".PYWWWWWWYP.",
      ".PYYYYYYYYP.",
      "..PPPPPPPP..",
      "...P....P...",
      "..P......P..",
      "...P....P...",
      "............"
    ]
  },
  hearing: {
    colors: { '.': 'transparent', 'B': '#111827', 'S': '#f6c7a6', 'P': '#fca5a5' },
    pixels: [
      "............",
      "...BBBB.....",
      "..BSSSB.....",
      "..BSPSSB....",
      "..BSPSSSB...",
      "..BSPSPSSB..",
      "..BSPSSSSB..",
      "..BSSSSSB...",
      "...BSPSSB...",
      "....BSSB....",
      ".....BB.....",
      "............"
    ]
  },
  default: {
    colors: { '.': 'transparent', 'B': '#111827', 'Y': '#facc15' },
    pixels: [
      ".....BB.....",
      "....BYYB....",
      "...BYYYYB...",
      "..BYYYYYYB..",
      ".BYYYYYYYYB.",
      "..BYYYYYYB..",
      "...BYYYYB...",
      "....BYYB....",
      ".....BB.....",
      "............",
      "............",
      "............"
    ]
  }
};

// --- 日本地図のドットマトリクス ---
const JAPAN_MAP_PIXELS = [
  "................................",
  "................................",
  "..........................HH....",
  "........................HHHHH...",
  ".........................HHH....",
  "..........................H.....",
  "................................",
  ".......................TT.......",
  "......................TTT.......",
  ".....................TTT........",
  ".....................TT.........",
  "....................KKK.........",
  "....................KKKK........",
  "..................CCCCC.........",
  ".................CCCCCC.........",
  "...............NNNCCC...........",
  "..............NNNNN.............",
  "...........GGGGNNN..............",
  "..........GGGGGG................",
  ".........GGGGG..................",
  "...........SSSS.................",
  "............SS..................",
  "......QQQ.......................",
  ".....QQQQQ......................",
  ".....QQQQ.......................",
  "......QQ........................",
  ".......Q........................",
  "................................",
  "................................",
  "................................",
];

const MAP_COLORS = {
  '.': 'transparent',
  'H': '#15803d', // Hokkaido
  'T': '#16a34a', // Tohoku
  'K': '#22c55e', // Kanto
  'C': '#16a34a', // Chubu
  'N': '#15803d', // Kansai
  'G': '#16a34a', // Chugoku
  'S': '#22c55e', // Shikoku
  'Q': '#15803d'  // Kyushu
};

const MAP_COORDS = {
  "北海道": { x: 84, y: 12 },
  "東北": { x: 71, y: 28 },
  "関東": { x: 65, y: 40 },
  "中部": { x: 56, y: 46 },
  "関西": { x: 46, y: 53 },
  "中国": { x: 31, y: 60 },
  "四国": { x: 38, y: 68 },
  "九州": { x: 18, y: 80 },
};

const AREA_TO_MAP_CODE = {
  "北海道": "H",
  "東北": "T",
  "関東": "K",
  "中部": "C",
  "関西": "N",
  "中国": "G",
  "四国": "S",
  "九州": "Q",
};

const AREA_LABELS = [
  { area: "北海道", label: "北海道", x: 84, y: 6 },
  { area: "東北", label: "東北", x: 72, y: 22 },
  { area: "関東", label: "関東", x: 66, y: 34 },
  { area: "中部", label: "中部", x: 56, y: 42 },
  { area: "関西", label: "関西", x: 46, y: 49 },
  { area: "中国", label: "中国", x: 31, y: 57 },
  { area: "四国", label: "四国", x: 38, y: 75 },
  { area: "九州", label: "九州", x: 18, y: 86 },
];

const PREF_TO_AREA = {
  "北海道": "北海道",
  "青森県": "東北", "岩手県": "東北", "宮城県": "東北", "秋田県": "東北", "山形県": "東北", "福島県": "東北",
  "茨城県": "関東", "栃木県": "関東", "群馬県": "関東", "埼玉県": "関東", "千葉県": "関東", "東京都": "関東", "神奈川県": "関東",
  "新潟県": "中部", "富山県": "中部", "石川県": "中部", "福井県": "中部", "山梨県": "中部", "長野県": "中部", "岐阜県": "中部", "静岡県": "中部", "愛知県": "中部",
  "三重県": "関西", "滋賀県": "関西", "京都府": "関西", "大阪府": "関西", "兵庫県": "関西", "奈良県": "関西", "和歌山県": "関西",
  "鳥取県": "中国", "島根県": "中国", "岡山県": "中国", "広島県": "中国", "山口県": "中国",
  "徳島県": "四国", "香川県": "四国", "愛媛県": "四国", "高知県": "四国",
  "福岡県": "九州", "佐賀県": "九州", "長崎県": "九州", "熊本県": "九州", "大分県": "九州", "宮崎県": "九州", "鹿児島県": "九州", "沖縄県": "九州"
};

const USERS_MASTER = {
  "しんまい": { id: 1, charType: "hero", className: "ゆうしゃ", level: 1 },
  "アラン": { id: 2, charType: "mage", className: "まほうつかい", level: 3 },
  "トーマス": { id: 3, charType: "merchant", className: "しょうにん", level: 5 },
  "レジェンド": { id: 4, charType: "hero", className: "でんせつ", level: 10 }
};

const USER_ACCOUNT_PROFILES = {
  "しんまい": { fullName: "新米 太郎", account: "char-001-hero@kaientai.local" },
  "アラン": { fullName: "有馬 蘭", account: "char-002-mage@kaientai.local" },
  "トーマス": { fullName: "富松 翔", account: "char-003-merchant@kaientai.local" },
  "レジェンド": { fullName: "伝堂 暁", account: "char-004-hero@kaientai.local" },
};

const MAP_CSV_SORT_OPTIONS = [
  { value: "all", label: "全件" },
  { value: "project", label: "案件ごと" },
  { value: "owner", label: "担当ごと" },
];

const CHAR_CLASSES = [
  { type: "hero", name: "ゆうしゃ" },
  { type: "mage", name: "まほうつかい" },
  { type: "merchant", name: "しょうにん" },
  { type: "fighter", name: "ぶとうか" },
  { type: "priest", name: "そうりょ" },
  { type: "thief", name: "とうぞく" }
];

const INITIAL_USER = { id: 1, name: "しんまい", charType: "hero", className: "ゆうしゃ", level: 1, exp: 0, gold: 0, nextExp: 100 };

const INITIAL_KPI = {
  hearing: { current: 395, target: 400, name: "ヒアリング", icon: "耳", color: "bg-blue-500" },
  estimate: { current: 198, target: 200, name: "見積もり", icon: "巻", color: "bg-yellow-500" },
  contract: { current: 29, target: 30, name: "契約", icon: "冠", color: "bg-red-500" },
};

const INITIAL_CLIENTS = [
  { id: 1, name: "サッポロさくら苑", status: "未着手", area: "北海道", progress: { hearing: 0, estimate: 0, contract: 0 }, profit: 0 },
  { id: 2, name: "アオモリクリニック", status: "ヒアリング中", area: "東北", progress: { hearing: 2, estimate: 0, contract: 0 }, profit: 0 },
  { id: 3, name: "トウキョウみらい苑", status: "契約済み", area: "関東", progress: { hearing: 5, estimate: 3, contract: 1 }, profit: 1500000 },
  { id: 4, name: "ナゴヤかいごセンター", status: "見積もり中", area: "中部", progress: { hearing: 4, estimate: 1, contract: 0 }, profit: 0 },
  { id: 5, name: "オオサカしんりょう所", status: "未着手", area: "関西", progress: { hearing: 0, estimate: 0, contract: 0 }, profit: 0 },
  { id: 6, name: "ヒロシマクリニック", status: "未着手", area: "中国", progress: { hearing: 0, estimate: 0, contract: 0 }, profit: 0 },
  { id: 7, name: "タカマツしんりょう苑", status: "未着手", area: "四国", progress: { hearing: 0, estimate: 0, contract: 0 }, profit: 0 },
  { id: 8, name: "フクオカかいごセンター", status: "未着手", area: "九州", progress: { hearing: 0, estimate: 0, contract: 0 }, profit: 0 },
];

const INITIAL_LOGS = [
  { id: 1, date: "3/30", userName: "レジェンド", clientName: "トウキョウみらい苑", area: "関東", actionType: "契約", earnedExp: 500, sales: 1500000, profit: 0 },
  { id: 2, date: "3/30", userName: "アラン", clientName: "ナゴヤかいごセンター", area: "中部", actionType: "見積もり", earnedExp: 50, sales: 800000, profit: 0 },
  { id: 3, date: "3/31", userName: "トーマス", clientName: "アオモリクリニック", area: "東北", actionType: "ヒアリング", earnedExp: 25, sales: 0, profit: 0 },
];

const ACTIONS = {
  HEARING: { exp: 25, gold: 5, icon: "耳", baseSales: 0 },
  ESTIMATE: { exp: 50, gold: 20, icon: "巻", baseSales: 500000 },
  CONTRACT: { exp: 500, gold: 100, icon: "冠", baseSales: 800000 },
};

const STARTUP_POP_STORAGE_KEY = "kairntai-startup-pop-v1";
const VILLAGE_PROFIT_UNIT = 50000;
const TRANSPORT_UNLOCK_PROFIT_THRESHOLD = 500000;
const STATUE_PROFIT_THRESHOLD = 1000000;
const PROFIT_G_PER_COIN = 1000;
const PROFIT_COINS_PER_BUNDLE = 10000;
const ADVANCED_VILLAGE_MILESTONE_START = 2100000;
const ADVANCED_VILLAGE_MILESTONE_STEP = 100000;
const ADVANCED_VILLAGE_DEVELOPMENTS = [
  { title: "中央市場ホール", comment: "巨大な市場が開き、商人が絶えず集うようになった。", glyph: "市", left: 34, bottom: 46, bg: "#fde68a", fg: "#111827" },
  { title: "路面電車ターミナル", comment: "新しい公共交通が村の動脈として走り始めた。", glyph: "電", left: 58, bottom: 46, bg: "#bfdbfe", fg: "#111827" },
  { title: "観光案内所", comment: "外からの来訪者を迎える玄関口が整備された。", glyph: "観", left: 74, bottom: 45, bg: "#fef9c3", fg: "#111827" },
  { title: "大図書館", comment: "知識を蓄える大規模な書庫が完成した。", glyph: "書", left: 42, bottom: 50, bg: "#ddd6fe", fg: "#111827" },
  { title: "工業団地", comment: "生産施設が集まり、製造力が一段と高まった。", glyph: "工", left: 66, bottom: 49, bg: "#d1d5db", fg: "#111827" },
  { title: "高速道路IC", comment: "広域流通の要衝となる接続点が開通した。", glyph: "高", left: 52, bottom: 52, bg: "#c7d2fe", fg: "#111827" },
  { title: "中央病院", comment: "高度な医療体制で村の安心が強化された。", glyph: "医", left: 80, bottom: 50, bg: "#fecaca", fg: "#111827" },
  { title: "芸術公園", comment: "噴水と彫刻が並ぶ憩いの公園が人気を集めている。", glyph: "芸", left: 30, bottom: 47, bg: "#f9a8d4", fg: "#111827" },
  { title: "物流センター", comment: "物資の集配が効率化され、倉庫網が最適化された。", glyph: "物", left: 62, bottom: 54, bg: "#fed7aa", fg: "#111827" },
  { title: "国際駅", comment: "遠方との接続が増え、交流人口が急増した。", glyph: "駅", left: 46, bottom: 56, bg: "#e2e8f0", fg: "#111827" },
  { title: "テックキャンパス", comment: "技術者が集い、新産業の研究が進んでいる。", glyph: "技", left: 72, bottom: 56, bg: "#bae6fd", fg: "#111827" },
  { title: "新市庁舎", comment: "行政機能が強化され、都市運営が安定した。", glyph: "庁", left: 56, bottom: 58, bg: "#f8fafc", fg: "#111827" },
  { title: "メガソーラー", comment: "広大な発電設備が昼の電力需要を支えている。", glyph: "陽", left: 35, bottom: 55, bg: "#fde047", fg: "#111827" },
  { title: "風力発電群", comment: "丘陵地に風車が並び、再生可能エネルギーが増加。", glyph: "風", left: 82, bottom: 57, bg: "#c4b5fd", fg: "#111827" },
  { title: "国際展示場", comment: "大型イベントが開催され、商談が活発になった。", glyph: "展", left: 48, bottom: 60, bg: "#fed7aa", fg: "#111827" },
  { title: "研究学園都市", comment: "教育と研究が連動し、知的基盤が飛躍した。", glyph: "研", left: 64, bottom: 61, bg: "#bfdbfe", fg: "#111827" },
  { title: "中央データセンター", comment: "都市機能を支える計算資源が大幅に増強された。", glyph: "算", left: 38, bottom: 61, bg: "#d1fae5", fg: "#111827" },
  { title: "河川再開発地区", comment: "水辺空間が再整備され、景観と防災が向上した。", glyph: "河", left: 74, bottom: 60, bg: "#67e8f9", fg: "#111827" },
  { title: "歴史資料館", comment: "開拓の記録が展示され、文化の厚みが増した。", glyph: "史", left: 28, bottom: 60, bg: "#e5e7eb", fg: "#111827" },
  { title: "空港第2ターミナル", comment: "空路需要に対応し、国際便の発着が始まった。", glyph: "空", left: 58, bottom: 63, bg: "#c7d2fe", fg: "#111827" },
  { title: "宇宙通信局", comment: "衛星通信網が整備され、情報連携が強化された。", glyph: "宇", left: 83, bottom: 63, bg: "#c4b5fd", fg: "#111827" },
  { title: "環状モノレール", comment: "主要区画を結ぶ環状線が都市回遊を支えている。", glyph: "輪", left: 44, bottom: 64, bg: "#93c5fd", fg: "#111827" },
  { title: "臨海副都心", comment: "新たな商業中枢が生まれ、夜景が華やいだ。", glyph: "湾", left: 69, bottom: 64, bg: "#a5f3fc", fg: "#111827" },
  { title: "文化交流ドーム", comment: "多様な催しが開かれ、都市の魅力が広がった。", glyph: "文", left: 33, bottom: 66, bg: "#fbcfe8", fg: "#111827" },
  { title: "国立劇場", comment: "一流の公演が連日満席となる文化拠点が誕生。", glyph: "劇", left: 53, bottom: 66, bg: "#fca5a5", fg: "#111827" },
  { title: "未来農業プラント", comment: "高効率な生産方式で食料供給が安定した。", glyph: "農", left: 78, bottom: 66, bg: "#86efac", fg: "#111827" },
  { title: "AI管制センター", comment: "交通・防災・電力の統合制御が実現した。", glyph: "智", left: 60, bottom: 68, bg: "#bfdbfe", fg: "#111827" },
  { title: "浮遊庭園区画", comment: "上空庭園が整備され、新たな観光名所となった。", glyph: "園", left: 40, bottom: 68, bg: "#bbf7d0", fg: "#111827" },
  { title: "王都迎賓街区", comment: "格式ある街並みが整い、要人の往来が増えた。", glyph: "王", left: 70, bottom: 69, bg: "#fde68a", fg: "#111827" },
  { title: "天空城プロジェクト", comment: "空へ伸びる象徴建築が完成し、伝説級の都となった。", glyph: "天", left: 50, bottom: 70, bg: "#e2e8f0", fg: "#111827" },
];
const VILLAGE_MILESTONES = [
  { threshold: 50000, phase: "第1段階: 開拓と定住", title: "始まりの看板", comment: "村の名前が荒野に刻まれた。" },
  { threshold: 100000, phase: "第1段階: 開拓と定住", title: "焚き火とテント", comment: "冒険者たちの暮らしが始まる。" },
  { threshold: 150000, phase: "第1段階: 開拓と定住", title: "古びた井戸", comment: "生活用の水場が整った。" },
  { threshold: 200000, phase: "第1段階: 開拓と定住", title: "家庭菜園", comment: "小さな芽が村の希望になった。" },
  { threshold: 250000, phase: "第1段階: 開拓と定住", title: "道具置き場", comment: "開拓用の資材を保管できるようになった。" },
  { threshold: 300000, phase: "第1段階: 開拓と定住", title: "木の家", comment: "テントが家へ進化した。" },
  { threshold: 350000, phase: "第1段階: 開拓と定住", title: "土の道", comment: "村の移動がぐっと楽になった。" },
  { threshold: 400000, phase: "第1段階: 開拓と定住", title: "木の柵", comment: "村を守る外周ができた。" },
  { threshold: 450000, phase: "第1段階: 開拓と定住", title: "2人目の村人", comment: "新しい仲間が移住してきた。" },
  { threshold: 500000, phase: "第1段階: 開拓と定住", title: "村長の家", comment: "村の中心となる拠点が完成した。" },

  { threshold: 550000, phase: "第2段階: 集落から村へ", title: "小さな祠", comment: "村の端に祈りの場ができた。" },
  { threshold: 600000, phase: "第2段階: 集落から村へ", title: "鶏小屋", comment: "ニワトリが走り回るにぎやかな朝。" },
  { threshold: 650000, phase: "第2段階: 集落から村へ", title: "松明の街灯", comment: "夜道が明るく安全になった。" },
  { threshold: 700000, phase: "第2段階: 集落から村へ", title: "石造りの橋", comment: "小川を越えて行き来しやすくなった。" },
  { threshold: 750000, phase: "第2段階: 集落から村へ", title: "雑貨屋", comment: "アイテムを扱う店が開いた。" },
  { threshold: 800000, phase: "第2段階: 集落から村へ", title: "行商人の荷車", comment: "外からの交易が始まった。" },
  { threshold: 850000, phase: "第2段階: 集落から村へ", title: "花壇", comment: "村の景色が華やいだ。" },
  { threshold: 900000, phase: "第2段階: 集落から村へ", title: "鍛冶屋", comment: "煙突の煙がたなびく工房が稼働。" },
  { threshold: 950000, phase: "第2段階: 集落から村へ", title: "水車小屋", comment: "水車が回り、産業が動き始めた。" },
  { threshold: 1000000, phase: "第2段階: 集落から村へ", title: "中央噴水", comment: "広場に象徴となる噴水ができた。" },

  { threshold: 1050000, phase: "第3段階: 産業の発展と豊かさ", title: "酒場", comment: "夜にも灯りがともる活気が生まれた。" },
  { threshold: 1100000, phase: "第3段階: 産業の発展と豊かさ", title: "掲示板", comment: "情報と分析の拠点ができた。" },
  { threshold: 1150000, phase: "第3段階: 産業の発展と豊かさ", title: "石畳の道", comment: "道路が整備され、村の格が上がった。" },
  { threshold: 1200000, phase: "第3段階: 産業の発展と豊かさ", title: "果樹園", comment: "実りの木々が増えていく。" },
  { threshold: 1250000, phase: "第3段階: 産業の発展と豊かさ", title: "料理人の屋台", comment: "香ばしい匂いが広場を包む。" },
  { threshold: 1300000, phase: "第3段階: 産業の発展と豊かさ", title: "時計塔", comment: "村の時間を刻むシンボルが立った。" },
  { threshold: 1350000, phase: "第3段階: 産業の発展と豊かさ", title: "図書室", comment: "知恵が集まる館ができた。" },
  { threshold: 1400000, phase: "第3段階: 産業の発展と豊かさ", title: "開拓者の像", comment: "開拓の功績が像として残された。" },
  { threshold: 1450000, phase: "第3段階: 産業の発展と豊かさ", title: "厩舎", comment: "馬が村を走るようになった。" },
  { threshold: 1500000, phase: "第3段階: 産業の発展と豊かさ", title: "見張り塔と門", comment: "防衛設備が完成した。" },

  { threshold: 1550000, phase: "第4段階: 繁栄と文化の都", title: "薬草園と診療所", comment: "医療と薬草の体制が整った。" },
  { threshold: 1600000, phase: "第4段階: 繁栄と文化の都", title: "学問所", comment: "子どもたちが学ぶ声が響く。" },
  { threshold: 1650000, phase: "第4段階: 繁栄と文化の都", title: "仕立て屋", comment: "村人の装いが豪華になった。" },
  { threshold: 1700000, phase: "第4段階: 繁栄と文化の都", title: "魔術師の塔", comment: "怪しい塔と不思議な光が現れた。" },
  { threshold: 1750000, phase: "第4段階: 繁栄と文化の都", title: "劇場", comment: "吟遊詩人の歌が夜に広がる。" },
  { threshold: 1800000, phase: "第4段階: 繁栄と文化の都", title: "豪邸", comment: "拠点が豪華な館に改築された。" },
  { threshold: 1850000, phase: "第4段階: 繁栄と文化の都", title: "大倉庫", comment: "交易物資を蓄える拠点が完成。" },
  { threshold: 1900000, phase: "第4段階: 繁栄と文化の都", title: "公衆浴場", comment: "湯気とにぎわいが広場に満ちる。" },
  { threshold: 1950000, phase: "第4段階: 繁栄と文化の都", title: "お祝い花火", comment: "夜空を祝福の光が彩る。" },
  { threshold: 2000000, phase: "第4段階: 繁栄と文化の都", title: "迎賓館", comment: "小国のような威厳を持つ村になった。" },
  ...ADVANCED_VILLAGE_DEVELOPMENTS.map((development, idx) => ({
    threshold: ADVANCED_VILLAGE_MILESTONE_START + idx * ADVANCED_VILLAGE_MILESTONE_STEP,
    phase: idx < 10
      ? "第5段階: 都市基盤の拡張"
      : idx < 20
      ? "第6段階: 産業都市への進化"
      : "第7段階: 未来都市かいえんたい",
    title: development.title,
    comment: development.comment
  })),
];
const MAX_VILLAGE_PROFIT_TARGET = VILLAGE_MILESTONES[VILLAGE_MILESTONES.length - 1]?.threshold ?? 0;

// --- DQ風 UIコンポーネント ---
const DqWindow = ({ children, className = "", title = "" }) => (
  <div className={`relative fc-window p-4 text-white ${className}`}>
    {title && (
      <div className="absolute -top-[14px] left-4 fc-window-title px-2 text-[15px] sm:text-[17px] text-white">
        {title}
      </div>
    )}
    <div className={title ? "mt-1" : ""}>
      {children}
    </div>
  </div>
);

const DqCommand = ({ children, onClick, disabled, className = "", isActive = false }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`group relative w-full text-left pl-6 py-1.5 sm:py-2 focus:outline-none transition-none text-[15px] sm:text-[17px] leading-loose fc-command ${disabled ? 'is-disabled' : ''} ${className}`}
  >
    <span className={`absolute left-1 top-1/2 -translate-y-1/2 text-[14px] fc-command-cursor ${isActive ? 'animate-blink opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus:opacity-100'}`}>
      ▶
    </span>
    {children}
  </button>
);

const ProgressBar = ({ current, target, colorClass }) => {
  const percentage = Math.min(100, Math.max(0, (current / target) * 100));
  return (
    <div className="fc-progress">
      <div className={`fc-progress-fill ${colorClass} transition-all duration-1000`} style={{ width: `${percentage}%` }}></div>
    </div>
  );
};

const PixelCharacter = ({ type = 'hero', size = 48, className = "" }) => {
  const art = PIXEL_ARTS[type] || PIXEL_ARTS.hero;
  const overlays = CLASS_FEATURE_OVERLAYS[type] || [];
  return (
    <svg width={size} height={size} viewBox={`0 0 ${art.pixels[0].length} ${art.pixels.length}`} className={`pixel-art drop-shadow-md ${className}`} style={{ shapeRendering: 'crispEdges' }}>
      {art.pixels.map((rowStr, y) => rowStr.split('').map((char, x) => {
        if (art.colors[char] === 'transparent') return null;
        return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={art.colors[char]} />;
      }))}
      {overlays.map((overlay, idx) => (
        <rect
          key={`overlay-${type}-${idx}`}
          x={overlay.x}
          y={overlay.y}
          width={overlay.w}
          height={overlay.h}
          fill={overlay.color}
        />
      ))}
    </svg>
  );
};

const PixelActionBadge = ({ type = 'default', size = 24, className = "" }) => {
  const art = ACTION_BADGE_ARTS[type] || ACTION_BADGE_ARTS.default;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${art.pixels[0].length} ${art.pixels.length}`} className={`pixel-art ${className}`} style={{ shapeRendering: 'crispEdges' }}>
      {art.pixels.map((rowStr, y) => rowStr.split('').map((char, x) => {
        if (art.colors[char] === 'transparent') return null;
        return <rect key={`badge-${x}-${y}`} x={x} y={y} width="1.05" height="1.05" fill={art.colors[char]} />;
      }))}
    </svg>
  );
};

const formatG = (num) => new Intl.NumberFormat('ja-JP').format(num) + " G";
const formatId = (id) => "No." + String(id || 999).padStart(3, '0');
const escapeCsvField = (value) => {
  const text = String(value ?? "");
  if (/["\r\n,]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
};

const parseCsvLine = (line) => {
  const cells = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }
    if (char === ',' && !inQuotes) {
      cells.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  cells.push(current);
  return cells.map((cell) => String(cell ?? "").trim());
};

const parseCsvRows = (text) => String(text ?? "")
  .replace(/^\uFEFF/, "")
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line !== "")
  .map(parseCsvLine);

const getActionBadgeType = (actionType) => {
  if (actionType.includes("契約")) return "contract";
  if (actionType.includes("見積もり")) return "estimate";
  if (actionType.includes("ヒアリング")) return "hearing";
  return "default";
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home'); 
  const [guildTab, setGuildTab] = useState('sales'); 
  const [mapZoom, setMapZoom] = useState(1);
  const [villageZoom, setVillageZoom] = useState(0.9);
  const [user, setUser] = useState(INITIAL_USER);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState("");
  const [editCharType, setEditCharType] = useState("");
  const [selectedUserProfile, setSelectedUserProfile] = useState(null);
  const [kpi, setKpi] = useState(INITIAL_KPI);
  const [clients, setClients] = useState(INITIAL_CLIENTS);
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [selectedClientId, setSelectedClientId] = useState("");
  const [mapCsvSort, setMapCsvSort] = useState("all");
  const [editProgress, setEditProgress] = useState(null); // 進捗編集用のステート
  const [popup, setPopup] = useState({ show: false, message: "", isHighlight: false });
  const [dayCycleNow, setDayCycleNow] = useState(() => Date.now());
  const timerRef = useRef(null);
  const audioCtxRef = useRef(null);
  const queuedBgmRef = useRef(false);
  const bgmStateRef = useRef({ isRunning: false, schedulerId: null, nextNoteTime: 0, step: 0, master: null });
  const noiseBufferRef = useRef({ ctx: null, buffer: null });
  const lastInputSeTimeRef = useRef(0);
  const prevPopupShownRef = useRef(false);

  // 選択されたクライアントが変わったら、編集用ステートにコピー
  useEffect(() => {
    if (selectedClientId) {
      const client = clients.find(c => String(c.id) === selectedClientId);
      if (client) {
        setEditProgress({ ...client.progress, profit: client.profit || 0 });
      }
    } else {
      setEditProgress(null);
    }
  }, [selectedClientId, clients]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      const bgmState = bgmStateRef.current;
      if (bgmState.schedulerId) {
        clearInterval(bgmState.schedulerId);
        bgmState.schedulerId = null;
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
      }
      audioCtxRef.current = null;
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setDayCycleNow(Date.now());
    }, 240);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let saved = null;
    try {
      const raw = localStorage.getItem(STARTUP_POP_STORAGE_KEY);
      saved = raw ? JSON.parse(raw) : null;
    } catch {
      saved = null;
    }
    if (!saved?.message) return;

    setPopup({ show: true, message: saved.message, isHighlight: true });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setPopup({ show: false, message: "", isHighlight: false }), 4500);
    playRetroBgm();

    try {
      localStorage.removeItem(STARTUP_POP_STORAGE_KEY);
    } catch {
      // ignore localStorage errors
    }
  }, []);

  useEffect(() => {
    const handleFirstInteraction = () => {
      playRetroBgm();
    };

    window.addEventListener("pointerdown", handleFirstInteraction);
    window.addEventListener("keydown", handleFirstInteraction);
    return () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };
  }, []);

  useEffect(() => {
    const handleInputSound = (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)) return;
      if (target instanceof HTMLInputElement && target.type === "file") return;
      playInputSe();
    };

    window.addEventListener("input", handleInputSound, true);
    window.addEventListener("change", handleInputSound, true);
    return () => {
      window.removeEventListener("input", handleInputSound, true);
      window.removeEventListener("change", handleInputSound, true);
    };
  }, []);

  useEffect(() => {
    if (popup.show && !prevPopupShownRef.current) {
      playPopupSe(popup.isHighlight);
    }
    prevPopupShownRef.current = popup.show;
  }, [popup.show, popup.isHighlight]);

  const ensureAudioContext = () => {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new Ctx();
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  };

  const midiToFreq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

  const getNoiseBuffer = (ctx) => {
    if (noiseBufferRef.current.buffer && noiseBufferRef.current.ctx === ctx) {
      return noiseBufferRef.current.buffer;
    }
    const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBufferRef.current = { ctx, buffer };
    return buffer;
  };

  const scheduleChipNote = (ctx, destination, freq, time, duration, wave = "square", level = 0.1, detune = 0) => {
    if (!freq || duration <= 0) return;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, time);
    if (detune !== 0) {
      osc.detune.setValueAtTime(detune, time);
    }
    amp.gain.setValueAtTime(0.0001, time);
    amp.gain.exponentialRampToValueAtTime(Math.max(0.0002, level), time + 0.006);
    amp.gain.exponentialRampToValueAtTime(Math.max(0.0002, level * 0.42), time + Math.max(0.02, duration * 0.38));
    amp.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    osc.connect(amp);
    amp.connect(destination);
    osc.start(time);
    osc.stop(time + duration + 0.03);
  };

  const scheduleNoiseHit = (ctx, destination, time, duration = 0.05, level = 0.04) => {
    const source = ctx.createBufferSource();
    source.buffer = getNoiseBuffer(ctx);
    source.playbackRate.setValueAtTime(2.2, time);
    const highPass = ctx.createBiquadFilter();
    highPass.type = "highpass";
    highPass.frequency.setValueAtTime(1200, time);
    const lowPass = ctx.createBiquadFilter();
    lowPass.type = "lowpass";
    lowPass.frequency.setValueAtTime(3600, time);
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, time);
    amp.gain.exponentialRampToValueAtTime(Math.max(0.0002, level), time + 0.004);
    amp.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    source.connect(highPass);
    highPass.connect(lowPass);
    lowPass.connect(amp);
    amp.connect(destination);
    source.start(time);
    source.stop(time + duration + 0.03);
  };

  const startRetroBgmLoop = () => {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const state = bgmStateRef.current;
    if (state.isRunning) return;

    const master = ctx.createGain();
    const melodyBus = ctx.createGain();
    const harmonyBus = ctx.createGain();
    const bassBus = ctx.createGain();
    const bellBus = ctx.createGain();
    const noiseBus = ctx.createGain();
    melodyBus.gain.value = 0.22;
    harmonyBus.gain.value = 0.14;
    bassBus.gain.value = 0.2;
    bellBus.gain.value = 0.1;
    noiseBus.gain.value = 0.05;
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + 0.32);
    melodyBus.connect(master);
    harmonyBus.connect(master);
    bassBus.connect(master);
    bellBus.connect(master);
    noiseBus.connect(master);
    master.connect(ctx.destination);

    const waltzBarSteps = 12;
    const barPatterns = [
      { bass: [50, 57, 62], harmony: [66, 69], bell: 81 },
      { bass: [45, 52, 57], harmony: [64, 69], bell: 83 },
      { bass: [47, 54, 59], harmony: [62, 66], bell: 81 },
      { bass: [43, 50, 55], harmony: [59, 62], bell: 79 },
      { bass: [42, 50, 57], harmony: [62, 66], bell: 81 },
      { bass: [43, 50, 55], harmony: [59, 62], bell: 86 },
      { bass: [45, 52, 57], harmony: [61, 64], bell: 83 },
      { bass: [50, 57, 62], harmony: [62, 66], bell: 81 },
    ];
    const cycleSteps = barPatterns.length * waltzBarSteps;
    const bassPattern = Array.from({ length: cycleSteps }, () => null);
    const harmonyPattern = Array.from({ length: cycleSteps }, () => null);
    const bellPattern = Array.from({ length: cycleSteps }, () => null);
    barPatterns.forEach((bar, barIdx) => {
      const base = barIdx * waltzBarSteps;
      bassPattern[base] = bar.bass[0];
      bassPattern[base + 4] = bar.bass[1];
      bassPattern[base + 8] = bar.bass[2];
      harmonyPattern[base + 4] = bar.harmony[0];
      harmonyPattern[base + 8] = bar.harmony[1];
      bellPattern[base + 10] = bar.bell;
    });

    const melodyEvents = new Map([
      [0, { midi: 74, dur: 6 }],
      [6, { midi: 76, dur: 2 }],
      [8, { midi: 78, dur: 4 }],
      [12, { midi: 81, dur: 4 }],
      [16, { midi: 79, dur: 4 }],
      [20, { midi: 78, dur: 4 }],
      [24, { midi: 74, dur: 6 }],
      [30, { midi: 71, dur: 2 }],
      [32, { midi: 74, dur: 4 }],
      [36, { midi: 79, dur: 4 }],
      [40, { midi: 78, dur: 4 }],
      [44, { midi: 76, dur: 4 }],
      [48, { midi: 74, dur: 4 }],
      [52, { midi: 78, dur: 4 }],
      [56, { midi: 81, dur: 4 }],
      [60, { midi: 83, dur: 4 }],
      [64, { midi: 81, dur: 4 }],
      [68, { midi: 79, dur: 4 }],
      [72, { midi: 78, dur: 4 }],
      [76, { midi: 76, dur: 4 }],
      [80, { midi: 74, dur: 2 }],
      [82, { midi: 71, dur: 2 }],
      [84, { midi: 69, dur: 4 }],
      [88, { midi: 73, dur: 2 }],
      [90, { midi: 74, dur: 6 }],
    ]);

    const tempo = 104;
    const stepDuration = 60 / tempo / 4;
    const scheduleAheadTime = 0.45;

    state.isRunning = true;
    state.master = master;
    state.nextNoteTime = ctx.currentTime + 0.04;
    state.step = 0;

    const scheduler = () => {
      while (state.nextNoteTime < ctx.currentTime + scheduleAheadTime) {
        const step = state.step;
        const cycleStep = step % cycleSteps;
        const melodyEvent = melodyEvents.get(cycleStep);
        const harmonyMidi = harmonyPattern[cycleStep];
        const bassMidi = bassPattern[cycleStep];
        const bellMidi = bellPattern[cycleStep];

        if (melodyEvent) {
          scheduleChipNote(
            ctx,
            melodyBus,
            midiToFreq(melodyEvent.midi),
            state.nextNoteTime,
            stepDuration * melodyEvent.dur,
            "square",
            0.11,
            cycleStep % waltzBarSteps === 0 ? 5 : 0
          );
        }
        if (harmonyMidi !== null) {
          scheduleChipNote(
            ctx,
            harmonyBus,
            midiToFreq(harmonyMidi),
            state.nextNoteTime,
            stepDuration * 2.9,
            "square",
            0.062,
            -5
          );
        }
        if (bassMidi !== null) {
          scheduleChipNote(
            ctx,
            bassBus,
            midiToFreq(bassMidi),
            state.nextNoteTime,
            stepDuration * 3.4,
            "triangle",
            0.088
          );
        }
        if (bellMidi !== null) {
          scheduleChipNote(
            ctx,
            bellBus,
            midiToFreq(bellMidi),
            state.nextNoteTime,
            stepDuration * 1.25,
            "triangle",
            0.05,
            11
          );
        }

        if (cycleStep % waltzBarSteps === 0) {
          scheduleNoiseHit(ctx, noiseBus, state.nextNoteTime, 0.05, 0.02);
        } else if (cycleStep % waltzBarSteps === 8) {
          scheduleNoiseHit(ctx, noiseBus, state.nextNoteTime, 0.04, 0.013);
        }

        state.nextNoteTime += stepDuration;
        state.step += 1;
      }
    };

    scheduler();
    state.schedulerId = window.setInterval(scheduler, 70);
  };

  const playRetroBgm = () => {
    queuedBgmRef.current = true;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const run = () => {
      queuedBgmRef.current = false;
      startRetroBgmLoop();
    };
    if (ctx.state === "suspended") {
      ctx.resume().then(run).catch(() => {
        queuedBgmRef.current = true;
      });
      return;
    }
    run();
  };

  const playInputSe = () => {
    const nowMs = performance.now();
    if (nowMs - lastInputSeTimeRef.current < 65) return;
    lastInputSeTimeRef.current = nowMs;

    const ctx = ensureAudioContext();
    if (!ctx) return;

    const run = () => {
      const destination = bgmStateRef.current.master || ctx.destination;
      const t = ctx.currentTime + 0.002;
      scheduleChipNote(ctx, destination, 1174.66, t, 0.042, "square", 0.045);
      scheduleChipNote(ctx, destination, 1567.98, t + 0.028, 0.028, "square", 0.032);
    };

    if (ctx.state === "suspended") {
      ctx.resume().then(run).catch(() => {
        queuedBgmRef.current = true;
      });
      return;
    }
    run();
  };

  const playPopupSe = (isHighlight) => {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const run = () => {
      const destination = bgmStateRef.current.master || ctx.destination;
      const t = ctx.currentTime + 0.01;
      const notes = isHighlight
        ? [659.25, 783.99, 1046.5]
        : [523.25, 659.25];
      notes.forEach((freq, idx) => {
        scheduleChipNote(
          ctx,
          destination,
          freq,
          t + idx * 0.07,
          isHighlight ? 0.11 : 0.08,
          idx === notes.length - 1 && isHighlight ? "triangle" : "square",
          isHighlight ? 0.08 : 0.055
        );
      });
      scheduleNoiseHit(ctx, destination, t + (isHighlight ? 0.03 : 0.015), 0.04, isHighlight ? 0.035 : 0.022);
    };

    if (ctx.state === "suspended") {
      ctx.resume().then(run).catch(() => {
        queuedBgmRef.current = true;
      });
      return;
    }
    run();
  };

  const getCharInfo = (userName) => {
    if (userName === user.name) {
      return { id: user.id, charType: user.charType, className: user.className, level: user.level };
    }
    return USERS_MASTER[userName] || { id: 999, charType: 'hero', className: 'みならい', level: 1 };
  };

  const getBorderClassByLevel = (level) => {
    if (level >= 10) return "animate-rainbow-border border-[3px]";
    if (level >= 5) return "border-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.8)] border-[3px]";
    if (level >= 4) return "border-gray-300 shadow-[0_0_8px_rgba(209,213,219,0.8)] border-[3px]";
    if (level >= 3) return "border-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.8)] border-[3px]";
    if (level >= 2) return "border-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)] border-[3px]";
    return "border-white border-[3px]";
  };

  const getBgColorByLevel = (level) => {
    if (level >= 25) return "bg-gradient-to-br from-yellow-500 to-red-600";
    if (level >= 20) return "bg-purple-900";
    if (level >= 15) return "bg-red-900";
    if (level >= 10) return "bg-blue-900";
    if (level >= 5) return "bg-green-900";
    return "bg-black";
  };

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const hexToRgb = (hex) => {
    const normalized = String(hex).replace('#', '');
    if (normalized.length !== 6) return { r: 0, g: 0, b: 0 };
    const parsed = Number.parseInt(normalized, 16);
    if (Number.isNaN(parsed)) return { r: 0, g: 0, b: 0 };
    return {
      r: (parsed >> 16) & 255,
      g: (parsed >> 8) & 255,
      b: parsed & 255
    };
  };
  const rgbToHex = (r, g, b) => `#${[r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')}`;
  const mixHex = (from, to, ratio) => {
    const t = clamp01(ratio);
    const a = hexToRgb(from);
    const b = hexToRgb(to);
    return rgbToHex(
      a.r + (b.r - a.r) * t,
      a.g + (b.g - a.g) * t,
      a.b + (b.b - a.b) * t
    );
  };
  const blendDaySunsetNight = (dayHex, sunsetHex, nightHex, twilight, night) =>
    mixHex(mixHex(dayHex, sunsetHex, twilight), nightHex, night);
  const smooth01 = (v) => {
    const t = clamp01(v);
    return t * t * (3 - 2 * t);
  };
  const range01 = (value, start, end) => clamp01((value - start) / Math.max(0.0001, end - start));
  const DAY_CYCLE_MS = 60000;
  const dayCycleProgress = ((dayCycleNow % DAY_CYCLE_MS) + DAY_CYCLE_MS) % DAY_CYCLE_MS / DAY_CYCLE_MS;
  const villageHour = dayCycleProgress * 24;
  const dawnRise = smooth01(range01(villageHour, 4.5, 8));
  const duskFall = smooth01(range01(villageHour, 16, 20.5));
  const preDawnDark = 1 - smooth01(range01(villageHour, 4.5, 7.2));
  const nightDensity = villageHour >= 12 ? duskFall : preDawnDark;
  const twilightWarmth = villageHour >= 12
    ? smooth01(range01(villageHour, 16, 19.3)) * (1 - smooth01(range01(villageHour, 19.3, 21.6)))
    : 0;
  const isEveningToMidnight = villageHour >= 16 && villageHour < 24;
  const cityLightLevel = clamp01(
    isEveningToMidnight
      ? smooth01(range01(villageHour, 16.2, 20.8)) * (1 - smooth01(range01(villageHour, 23.2, 24)))
      : 0
  );
  const lightDisplayGate = isEveningToMidnight ? 1 : 0;
  const villageStageBrightness = Math.max(0.56, Math.min(1.1, 1.08 - nightDensity * 0.43 + dawnRise * 0.04));
  const villageStageSaturation = Math.max(0.82, Math.min(1.16, 0.97 + twilightWarmth * 0.15 - nightDensity * 0.08));
  const isCityWindowLit = (seed, bonus = 0) => {
    if (!isEveningToMidnight) return false;
    const threshold = 16 + cityLightLevel * 76 + bonus;
    return Math.abs(seed * 37 + 17) % 100 < threshold;
  };

  const handleSaveProfile = () => {
    if (!editName.trim()) {
      alert("なまえを いれてください。");
      return;
    }
    const selectedClass = CHAR_CLASSES.find(c => c.type === editCharType) || CHAR_CLASSES[0];
    
    if (user.name !== editName.trim()) {
      const updatedLogs = logs.map(log => 
        log.userName === user.name ? { ...log, userName: editName.trim() } : log
      );
      setLogs(updatedLogs);
      setClients(prevClients =>
        prevClients.map(client =>
          client.owner === user.name ? { ...client, owner: editName.trim() } : client
        )
      );
    }
  
    setUser({
      ...user,
      name: editName.trim(),
      charType: editCharType,
      className: selectedClass.name
    });
    setIsEditingProfile(false);
  };

  // CSVファイルアップロード処理
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      const rows = parseCsvRows(text);
      const data = {};
      const importHeaderCandidates = new Set([
        "エリア(施設都道府県)",
        "エリア",
        "都道府県",
        "地域",
        "販売店名",
        "販売店",
        "ディーラー名",
        "代理店名",
        "しせつ(施設名)",
        "施設名",
        "施設",
        "担当者名(営業担当者名)",
        "担当者名",
        "営業担当",
        "担当者",
        "ヒアリング(件数)",
        "ヒアリング",
        "見積もり(件数)",
        "見積もり",
        "契約(件数)",
        "契約",
        "利益(円)",
        "利益",
        "りえき"
      ]);
      const headerRow = rows[0] || [];
      const hasHeaderRow = headerRow.some((cell) => importHeaderCandidates.has(cell));

      if (hasHeaderRow) {
        const firstDataRow = rows.slice(1).find((row) => row.some((cell) => cell !== "")) || [];
        headerRow.forEach((header, idx) => {
          if (!header) return;
          data[header] = String(firstDataRow[idx] ?? "").trim();
        });
      } else {
        rows.forEach((row) => {
          if (row.length < 2) return;
          const key = String(row[0] ?? "").trim();
          if (!key) return;
          data[key] = String(row[1] ?? "").trim();
        });
      }

      const getCsvValue = (...keys) => {
        for (const key of keys) {
          if (Object.prototype.hasOwnProperty.call(data, key) && String(data[key]).trim() !== "") {
            return String(data[key]).trim();
          }
        }
        return "";
      };

      const rawArea = getCsvValue(
        "エリア(施設都道府県)",
        "エリア",
        "都道府県",
        "地域"
      );
      const areaName = PREF_TO_AREA[rawArea] || '関東';
      const csvUserName = getCsvValue(
        "担当者名(営業担当者名)",
        "担当者名",
        "営業担当",
        "担当者"
      ) || user.name;
      const csvClientName = getCsvValue(
        "しせつ(施設名)",
        "施設名",
        "施設"
      ) || "ななしのしせつ";
      const csvDealerName = getCsvValue(
        "販売店名",
        "販売店",
        "ディーラー名",
        "代理店名"
      );
      const csvHearing = parseInt(getCsvValue(
        "ヒアリング(件数)",
        "ヒアリング"
      ) || "0", 10) || 0;
      const csvEstimate = parseInt(getCsvValue(
        "見積もり(件数)",
        "見積もり"
      ) || "0", 10) || 0;
      const csvContract = parseInt(getCsvValue(
        "契約(件数)",
        "契約"
      ) || "0", 10) || 0;
      const csvProfit = parseInt(getCsvValue(
        "利益(円)",
        "利益",
        "りえき"
      ) || "0", 10) || 0;
      
      const newClient = {
        id: Date.now(),
        name: csvClientName,
        dealerName: csvDealerName,
        status: '未着手',
        owner: csvUserName,
        area: areaName,
        progress: {
          hearing: csvHearing,
          estimate: csvEstimate,
          contract: csvContract,
        },
        profit: csvProfit,
      };

      if (newClient.progress.contract > 0) newClient.status = "契約済み";
      else if (newClient.progress.estimate > 0) newClient.status = "見積もり中";
      else if (newClient.progress.hearing > 0) newClient.status = "ヒアリング中";
      
      // ログと報酬の処理
      let expGained = 0;
      let goldGained = 0;
      let newLogs = [];
      let kpiUpdates = { ...kpi };
      const dateStr = new Date().toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' });

      newLogs.push({
        id: Date.now() + 5,
        date: dateStr,
        userName: csvUserName,
        clientName: newClient.name,
        area: newClient.area,
        actionType: "クエスト追加",
        earnedExp: 0,
        sales: 0,
        profit: 0
      });

      if (newClient.progress.hearing > 0) {
        expGained += newClient.progress.hearing * ACTIONS.HEARING.exp;
        goldGained += newClient.progress.hearing * ACTIONS.HEARING.gold;
        kpiUpdates.hearing.current += newClient.progress.hearing;
        newLogs.push({ id: Date.now() + 1, date: dateStr, userName: csvUserName, clientName: newClient.name, area: newClient.area, actionType: "ヒアリング", earnedExp: newClient.progress.hearing * ACTIONS.HEARING.exp, sales: 0, profit: 0 });
      }
      if (newClient.progress.estimate > 0) {
        expGained += newClient.progress.estimate * ACTIONS.ESTIMATE.exp;
        goldGained += newClient.progress.estimate * ACTIONS.ESTIMATE.gold;
        kpiUpdates.estimate.current += newClient.progress.estimate;
        newLogs.push({ id: Date.now() + 2, date: dateStr, userName: csvUserName, clientName: newClient.name, area: newClient.area, actionType: "見積もり", earnedExp: newClient.progress.estimate * ACTIONS.ESTIMATE.exp, sales: newClient.progress.estimate * ACTIONS.ESTIMATE.baseSales, profit: 0 });
      }
      if (newClient.progress.contract > 0) {
        expGained += newClient.progress.contract * ACTIONS.CONTRACT.exp;
        goldGained += newClient.progress.contract * ACTIONS.CONTRACT.gold;
        kpiUpdates.contract.current += newClient.progress.contract;
        newLogs.push({ id: Date.now() + 3, date: dateStr, userName: csvUserName, clientName: newClient.name, area: newClient.area, actionType: "契約", earnedExp: newClient.progress.contract * ACTIONS.CONTRACT.exp, sales: newClient.progress.contract * ACTIONS.CONTRACT.baseSales, profit: newClient.profit > 0 ? newClient.profit : 0 });
      } else if (newClient.profit > 0) {
        newLogs.push({ id: Date.now() + 4, date: dateStr, userName: csvUserName, clientName: newClient.name, area: newClient.area, actionType: "利益更新", earnedExp: 0, sales: 0, profit: newClient.profit });
      }

      setClients(prev => [...prev, newClient]);
      setLogs(prev => [...newLogs.reverse(), ...prev]);
      setKpi(kpiUpdates);

      let msg = `${csvUserName} が あたらしいクエスト\n「${newClient.name}」を ついかしました！`;
      let shouldPlayCelebration = false;

      // 現在のユーザー自身が取り込んだCSVの場合は経験値とゴールドを反映
      if (csvUserName === user.name) {
        let newExp = user.exp + expGained;
        let newLevel = Math.floor(newExp / 100) + 1;
        let isLevelUp = newLevel > user.level;
        let newNextExp = newLevel * 100;

        setUser({ ...user, exp: newExp, gold: user.gold + goldGained, level: newLevel, nextExp: newNextExp });

        if (expGained > 0) msg += `\n\nけいけんち ${expGained} を かくとく！\n${goldGained}ゴールド を てにいれた！`;
        if (isLevelUp) msg += `\n\n${user.name}の レベルが\n${newLevel} に あがった！`;
        shouldPlayCelebration = expGained > 0 || isLevelUp;
      } else {
        if (expGained > 0) msg += `\n\n${csvUserName}は ギルドで\nおおきな こうけんを しました！`;
      }

      setSelectedClientId(String(newClient.id)); 
      
      setPopup({ show: true, message: msg, isHighlight: true });
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setPopup({ show: false, message: "", isHighlight: false }), 4000);

      if (shouldPlayCelebration) {
        playRetroBgm();
        try {
          localStorage.setItem(STARTUP_POP_STORAGE_KEY, JSON.stringify({
            message: `さいかいボーナス！\n\n${msg}`,
            createdAt: Date.now()
          }));
        } catch {
          // localStorage error is non-fatal
        }
      }
    };
    reader.readAsText(file);
    e.target.value = ''; 
  };

  // 進捗報告をギルドに反映
  const handleReport = () => {
    const client = clients.find(c => String(c.id) === selectedClientId);
    if (!client) return;

    const diffHearing = editProgress.hearing - client.progress.hearing;
    const diffEstimate = editProgress.estimate - client.progress.estimate;
    const diffContract = editProgress.contract - client.progress.contract;
    const diffProfit = editProgress.profit - client.profit;

    if (diffHearing === 0 && diffEstimate === 0 && diffContract === 0 && diffProfit === 0) {
      setPopup({ show: true, message: "しんちょくに へんかは ありません。", isHighlight: false });
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setPopup({ show: false, message: "", isHighlight: false }), 2000);
      return;
    }

    let expGained = 0;
    let goldGained = 0;
    let newLogs = [];
    let kpiUpdates = { ...kpi };

    const dateStr = new Date().toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' });

    kpiUpdates.hearing.current = Math.max(0, kpiUpdates.hearing.current + diffHearing);
    kpiUpdates.estimate.current = Math.max(0, kpiUpdates.estimate.current + diffEstimate);
    kpiUpdates.contract.current = Math.max(0, kpiUpdates.contract.current + diffContract);

    // プラスの差分がある場合に、報酬ログを追加
    if (diffHearing > 0) {
      expGained += diffHearing * ACTIONS.HEARING.exp;
      goldGained += diffHearing * ACTIONS.HEARING.gold;
      newLogs.push({ id: Date.now() + 1, date: dateStr, userName: user.name, clientName: client.name, area: client.area, actionType: "ヒアリング", earnedExp: diffHearing * ACTIONS.HEARING.exp, sales: 0, profit: 0 });
    }
    if (diffEstimate > 0) {
      expGained += diffEstimate * ACTIONS.ESTIMATE.exp;
      goldGained += diffEstimate * ACTIONS.ESTIMATE.gold;
      newLogs.push({ id: Date.now() + 2, date: dateStr, userName: user.name, clientName: client.name, area: client.area, actionType: "見積もり", earnedExp: diffEstimate * ACTIONS.ESTIMATE.exp, sales: diffEstimate * ACTIONS.ESTIMATE.baseSales, profit: 0 });
    }
    if (diffContract > 0) {
      expGained += diffContract * ACTIONS.CONTRACT.exp;
      goldGained += diffContract * ACTIONS.CONTRACT.gold;
      newLogs.push({ id: Date.now() + 3, date: dateStr, userName: user.name, clientName: client.name, area: client.area, actionType: "契約", earnedExp: diffContract * ACTIONS.CONTRACT.exp, sales: diffContract * ACTIONS.CONTRACT.baseSales, profit: diffProfit > 0 ? diffProfit : 0 });
    } else if (diffProfit > 0) {
       newLogs.push({ id: Date.now() + 4, date: dateStr, userName: user.name, clientName: client.name, area: client.area, actionType: "利益更新", earnedExp: 0, sales: 0, profit: diffProfit });
    }

    // 差分がすべてマイナス/ゼロの場合も、履歴として残す
    if (diffHearing <= 0 && diffEstimate <= 0 && diffContract <= 0 && diffProfit <= 0) {
       newLogs.push({ id: Date.now() + 5, date: dateStr, userName: user.name, clientName: client.name, area: client.area, actionType: "記録なし", earnedExp: 0, sales: 0, profit: diffProfit });
    }

    // レベル更新
    let newExp = user.exp + expGained;
    let newLevel = Math.floor(newExp / 100) + 1;
    let isLevelUp = newLevel > user.level;
    let newNextExp = newLevel * 100;

    setUser({ ...user, exp: newExp, gold: user.gold + goldGained, level: newLevel, nextExp: newNextExp });
    setKpi(kpiUpdates);
    setLogs([...newLogs.reverse(), ...logs]);

    // クライアントの状態を更新
    let nextStatus = client.status;
    if (editProgress.contract > 0) nextStatus = "契約済み";
    else if (editProgress.estimate > 0) nextStatus = "見積もり中";
    else if (editProgress.hearing > 0) nextStatus = "ヒアリング中";

    const updatedClients = clients.map(c => 
      String(c.id) === String(client.id) 
      ? { ...c, owner: c.owner || user.name, status: nextStatus, progress: { hearing: editProgress.hearing, estimate: editProgress.estimate, contract: editProgress.contract }, profit: editProgress.profit }
      : c
    );
    setClients(updatedClients);

    let msg = "";
    if (expGained > 0 || diffProfit > 0) {
      msg = `${user.name}は ほうこくを まとめた！\n\nけいけんち ${expGained} を かくとく！\n${goldGained}ゴールド を てにいれた！`;
      if (diffProfit > 0 && diffContract > 0) msg += `\n\n${formatG(diffProfit)} の りえきを\nせいやくで かくとく！`;
      else if (diffProfit > 0) msg += `\n\n${formatG(diffProfit)} の りえきを\nついかで かくとく！`;
      if (isLevelUp) msg += `\n\n${user.name}の レベルが\n${newLevel} に あがった！`;
    } else {
      msg = `${user.name}は きろくを\nただしく しゅうせいした！`;
    }

    setPopup({ show: true, message: msg, isHighlight: isLevelUp || diffProfit > 0 });

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setPopup({ show: false, message: "", isHighlight: false });
    }, 4500); 
  };

  const latestClientOwnerMap = logs.reduce((map, log) => {
    if (log.clientName && !map.has(log.clientName)) {
      map.set(log.clientName, log.userName);
    }
    return map;
  }, new Map());

  const resolveClientOwnerName = (client) => client.owner || latestClientOwnerMap.get(client.name) || user.name;

  const getUserAccountProfile = (userName) => {
    const charInfo = getCharInfo(userName);
    const knownProfile = USER_ACCOUNT_PROFILES[userName];
    const account = knownProfile?.account || `char-${String(charInfo.id).padStart(3, '0')}-${charInfo.charType}@kaientai.local`;
    const fullName = knownProfile?.fullName || userName;
    return { account, fullName };
  };

  const sortClientsByMode = (sourceClients, mode) => {
    const list = [...sourceClients];
    if (mode === "project") {
      return list.sort((a, b) =>
        String(a.area || "").localeCompare(String(b.area || ""), 'ja') ||
        String(a.name || "").localeCompare(String(b.name || ""), 'ja') ||
        Number(a.id) - Number(b.id)
      );
    }
    if (mode === "owner") {
      return list.sort((a, b) =>
        resolveClientOwnerName(a).localeCompare(resolveClientOwnerName(b), 'ja') ||
        String(a.name || "").localeCompare(String(b.name || ""), 'ja') ||
        Number(a.id) - Number(b.id)
      );
    }
    return list.sort((a, b) => Number(a.id) - Number(b.id));
  };

  const handleExportClientsCsv = () => {
    const sortedClients = sortClientsByMode(clients, mapCsvSort);
    if (sortedClients.length === 0) {
      setPopup({ show: true, message: "しゅつりょく できる けんが ありません。", isHighlight: false });
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setPopup({ show: false, message: "", isHighlight: false }), 2500);
      return;
    }

    const header = [
      "エリア(施設都道府県)",
      "販売店名",
      "しせつ(施設名)",
      "ヒアリング(件数)",
      "見積もり(件数)",
      "契約(件数)",
      "利益(円)",
      "キャラクターアカウント情報",
      "担当者フルネーム"
    ];

    const rows = sortedClients.map((client) => {
      const ownerName = resolveClientOwnerName(client);
      const profile = getUserAccountProfile(ownerName);
      return [
        client.area || "",
        client.dealerName || "",
        client.name || "",
        Number(client.progress?.hearing) || 0,
        Number(client.progress?.estimate) || 0,
        Number(client.progress?.contract) || 0,
        Number(client.profit) || 0,
        profile.account,
        profile.fullName
      ];
    });

    const csvText = [header, ...rows]
      .map((row) => row.map(escapeCsvField).join(","))
      .join("\r\n");

    const now = new Date();
    const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}_${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}`;
    const blob = new Blob(["\uFEFF", csvText], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `quest_export_${mapCsvSort}_${stamp}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);

    setPopup({ show: true, message: `CSVを しゅつりょくしました。\nけんすう: ${rows.length}件`, isHighlight: false });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setPopup({ show: false, message: "", isHighlight: false }), 2500);
  };

  const dashboardData = logs.reduce((acc, log) => {
    if (!acc.users[log.userName]) acc.users[log.userName] = { sales: 0, profit: 0 };
    acc.total.sales += (log.sales || 0);
    acc.users[log.userName].sales += (log.sales || 0);
    return acc;
  }, { total: { sales: 0, profit: 0 }, users: {} });

  clients.forEach((client) => {
    const ownerName = resolveClientOwnerName(client);
    const clientProfit = Math.max(0, Number(client.profit) || 0);
    if (!dashboardData.users[ownerName]) dashboardData.users[ownerName] = { sales: 0, profit: 0 };
    dashboardData.total.profit += clientProfit;
    dashboardData.users[ownerName].profit += clientProfit;
  });

  const sortedUsers = Object.entries(dashboardData.users).sort((a, b) => b[1].profit - a[1].profit || b[1].sales - a[1].sales);
  const profitRankingUsers = sortedUsers.filter(([, data]) => (data?.profit || 0) > 0);
  const currentUserTotalProfit = Math.max(0, Math.floor(dashboardData.users[user.name]?.profit || 0));
  const profitCoinCount = Math.max(0, Math.floor(currentUserTotalProfit / PROFIT_G_PER_COIN));
  const profitBundleCount = Math.floor(profitCoinCount / PROFIT_COINS_PER_BUNDLE);
  const profitLooseCoinCount = profitCoinCount % PROFIT_COINS_PER_BUNDLE;
  const profitCoinCols = 17;
  const profitCoinSlots = Array.from({ length: profitLooseCoinCount }, (_, idx) => {
    const row = Math.floor(idx / profitCoinCols);
    const col = idx % profitCoinCols;
    const step = 94 / Math.max(1, profitCoinCols - 1);
    const offset = row % 2 === 1 ? step * 0.5 : 0;
    return {
      left: Math.min(96, 3 + col * step + offset),
      bottom: 4 + row * 2.4,
      z: 1 + row,
    };
  });
  const profitBundleCols = 7;
  const profitBundleSlots = Array.from({ length: profitBundleCount }, (_, idx) => {
    const row = Math.floor(idx / profitBundleCols);
    const col = idx % profitBundleCols;
    const step = 82 / Math.max(1, profitBundleCols - 1);
    const offset = row % 2 === 1 ? step * 0.3 : 0;
    return {
      left: Math.min(92, 9 + col * step + offset),
      bottom: 28 + row * 4.1,
      z: 14 + row,
    };
  });

  const renderUserProfileModal = () => {
    if (!selectedUserProfile) return null;
    
    const isSelf = selectedUserProfile === user.name;
    const charInfo = isSelf 
      ? { id: user.id, charType: user.charType, className: user.className, level: user.level }
      : USERS_MASTER[selectedUserProfile] || { id: 999, charType: 'hero', className: 'みならい', level: 1 };
      
    const userData = dashboardData.users[selectedUserProfile] || { sales: 0, profit: 0 };

    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/80 z-50 p-4 animate-fadeIn">
        <DqWindow className="w-full max-w-sm relative pb-14" title="ぼうけんしゃ じょうほう">
          <div className="flex flex-col items-center mb-6 mt-2">
            <div className={`p-3 rounded-[6px] mb-3 ${getBgColorByLevel(charInfo.level)} ${getBorderClassByLevel(charInfo.level)}`}>
               <PixelCharacter type={charInfo.charType} size={80} className="animate-bounce-slow" />
            </div>
            <div className="text-yellow-200 text-[13px]">{formatId(charInfo.id)}</div>
            <div className="text-[19px] font-bold text-white mb-2">{selectedUserProfile}</div>
            <div className="text-[15px] text-gray-300">しょくぎょう: {charInfo.className}</div>
            <div className="text-[15px] text-gray-300">レベル: <span className="text-white">{charInfo.level}</span></div>
          </div>
          
          <DqWindow title="ギルドでの こうけん" className="mb-4 text-[15px] leading-loose bg-black/50">
            <div className="flex justify-between items-center mb-1">
              <span className="text-gray-300">うりあげ</span>
              <span>{formatG(userData.sales)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300">りえき</span>
              <span className="text-yellow-200">{userData.profit > 0 ? formatG(userData.profit) : "—"}</span>
            </div>
          </DqWindow>

          <div className="flex justify-center mt-6">
            <button 
              onClick={() => setSelectedUserProfile(null)}
              className="px-8 py-2 border-[3px] border-white bg-black hover:bg-white/20 text-[15px] rounded-[6px] transition-colors"
            >
              とじる
            </button>
          </div>
        </DqWindow>
      </div>
    );
  };

  const renderHome = () => (
    <div className="space-y-4 animate-fadeIn p-4 pb-20">
      <DqWindow title="じょうたい">
        {isEditingProfile ? (
          <div className="space-y-4 animate-fadeIn mt-2">
            <div>
              <div className="text-[15px] mb-2">▼ なまえ</div>
              <input 
                type="text" 
                value={editName} 
                onChange={e => setEditName(e.target.value)} 
                className="w-full bg-black border-[3px] border-white rounded-[4px] p-2 text-white font-dq focus:outline-none focus:border-yellow-300 text-[17px]"
                maxLength={10}
              />
            </div>
            <div>
              <div className="text-[15px] mb-2 mt-4">▼ しょくぎょう</div>
              <div className="grid grid-cols-3 gap-2">
                {CHAR_CLASSES.map(c => (
                   <div 
                     key={c.type} 
                     onClick={() => setEditCharType(c.type)}
                     className={`border-[3px] rounded-[4px] p-2 flex flex-col items-center cursor-pointer transition-colors ${editCharType === c.type ? 'border-yellow-300 bg-white/20' : 'border-white bg-black hover:bg-gray-800'}`}
                   >
                     <PixelCharacter type={c.type} size={48} />
                     <div className="text-[12px] sm:text-[14px] text-center mt-3">{c.name}</div>
                   </div>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-white/30">
              <button onClick={() => setIsEditingProfile(false)} className="px-4 py-2 text-[15px] hover:text-gray-300">もどる</button>
              <button onClick={handleSaveProfile} className="px-6 py-2 border-[3px] border-white rounded-[4px] text-white hover:bg-white hover:text-black transition-colors">けってい</button>
            </div>
          </div>
        ) : (
          <div className="mt-2">
            <div className="flex gap-4 items-start mb-4">
              <div className={`p-2 shrink-0 rounded-[6px] transition-all duration-500 ${getBgColorByLevel(user.level)} ${getBorderClassByLevel(user.level)}`}>
                 <PixelCharacter type={user.charType} size={72} className="animate-bounce-slow" />
              </div>
              <div className="flex-1 text-[15px] sm:text-[17px] leading-loose pt-1">
                <div className="text-yellow-200 text-[13px] leading-none mb-1">{formatId(user.id)}</div>
                <div>なまえ: {user.name}</div>
                <div>しょくぎょう: {user.className}</div>
                <div>レベル: <span className="text-white">{user.level}</span></div>
              </div>
            </div>
            <div className="text-right mt-4">
              <button 
                onClick={() => { setEditName(user.name); setEditCharType(user.charType); setIsEditingProfile(true); }} 
                className="text-[14px] text-gray-300 hover:text-white border-b border-gray-400 hover:border-white transition-colors pb-0.5"
              >
                すがたを かえる ▶
              </button>
            </div>
          </div>
        )}
      </DqWindow>

      <div className="grid grid-cols-2 gap-4">
        <DqWindow>
          <div className="text-[15px]">けいけんち</div>
          <div className="text-right text-[17px] mb-3">{user.exp}</div>
          <div className="text-[15px]">つぎのレベル</div>
          <div className="text-right text-[17px]">{100 - (user.exp % 100)}</div>
          <ProgressBar current={user.exp % 100} target={100} colorClass="bg-blue-500" />
        </DqWindow>
        
        <DqWindow className="relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/12 via-yellow-200/4 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-black/20 to-transparent" />
            <div className="absolute left-1/2 -translate-x-1/2 bottom-[3%] z-[1] w-[78%] max-w-[188px]">
              <svg
                width="100%"
                height="100%"
                viewBox={`0 0 ${TREASURE_VAULT_ART.pixels[0].length} ${TREASURE_VAULT_ART.pixels.length}`}
                className="pixel-art w-full h-auto drop-shadow-[0_2px_0_rgba(0,0,0,0.35)]"
                style={{ shapeRendering: 'crispEdges' }}
              >
                {TREASURE_VAULT_ART.pixels.map((rowStr, y) => rowStr.split('').map((char, x) => {
                  if (TREASURE_VAULT_ART.colors[char] === 'transparent') return null;
                  return <rect key={`vault-${x}-${y}`} x={x} y={y} width="1" height="1" fill={TREASURE_VAULT_ART.colors[char]} />;
                }))}
              </svg>
            </div>
            {profitBundleSlots.map((bundle, idx) => (
              <div
                key={`profit-bundle-${idx}`}
                className="absolute w-[14px] h-[8px] border border-black/35 rounded-[1px] overflow-hidden"
                style={{
                  left: `${bundle.left}%`,
                  bottom: `${bundle.bottom}%`,
                  zIndex: bundle.z + 4,
                  background: 'linear-gradient(180deg, #dcfce7 0%, #86efac 100%)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.55)',
                }}
              >
                <div className="absolute left-[5px] top-0 bottom-0 w-[3px] bg-[#0f766e]/75" />
                <div className="absolute inset-x-0 top-[3px] h-[1px] bg-[#0f766e]/65" />
              </div>
            ))}
            {profitCoinSlots.map((coin, idx) => (
              <div
                key={`profit-coin-${idx}`}
                className="absolute w-[7px] h-[4px] rounded-full border border-black/35"
                style={{
                  left: `${coin.left}%`,
                  bottom: `${coin.bottom}%`,
                  zIndex: coin.z + 3,
                  background: 'linear-gradient(180deg, #fde68a 0%, #f59e0b 100%)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.55)',
                }}
              />
            ))}
          </div>
          <div className="relative z-[5]">
            <div className="text-[15px]">そうりえき</div>
            <div className="text-right text-[17px] text-yellow-200">{currentUserTotalProfit > 0 ? formatG(currentUserTotalProfit) : "—"}</div>
            <div className="mt-3 flex justify-center opacity-85">
              <span className="text-[32px]">G</span>
            </div>
            <div className="text-center text-[10px] text-yellow-100/85 mt-1">
              {profitBundleCount > 0
                ? `札束 ${profitBundleCount} 束 / コイン ${profitLooseCoinCount} 枚`
                : `コイン ${profitLooseCoinCount} 枚`}
            </div>
          </div>
        </DqWindow>
      </div>

      <DqWindow title="もくひょう (KPI)">
        <div className="space-y-4 mt-2">
          {Object.entries(kpi).map(([key, data]) => (
            <div key={key}>
              <div className="flex justify-between text-[15px] mb-1">
                <span>{data.icon} {data.name}</span>
                <span className={data.current >= data.target ? 'text-yellow-300 font-bold' : ''}>
                  {data.current} <span className="text-gray-400">/ {data.target}</span>
                </span>
              </div>
              <ProgressBar current={data.current} target={data.target} colorClass={data.color} />
            </div>
          ))}
        </div>
      </DqWindow>
    </div>
  );

  const renderVillage = () => {
    const userProfitMap = new Map(sortedUsers);
    if (!userProfitMap.has(user.name)) {
      userProfitMap.set(user.name, { sales: 0, profit: 0 });
    }

    const villageContributors = Array.from(userProfitMap.entries())
      .map(([userName, data]) => {
        const profit = Math.max(0, data?.profit || 0);
        const points = Math.floor(profit / VILLAGE_PROFIT_UNIT);
        return {
          userName,
          profit,
          points,
          houses: Math.min(12, points),
          facilities: Math.min(4, Math.floor(points / 4)),
          vehicles: Math.min(3, Math.floor(points / 7)),
          charInfo: getCharInfo(userName)
        };
      })
      .sort((a, b) => b.profit - a.profit);

    const totalVillagePoints = villageContributors.reduce((sum, userData) => sum + userData.points, 0);
    const totalVillageProfit = villageContributors.reduce((sum, userData) => sum + userData.profit, 0);
    const isTransportUnlocked = totalVillageProfit > TRANSPORT_UNLOCK_PROFIT_THRESHOLD;
    const buildingGrowthPoints = totalVillageProfit >= TRANSPORT_UNLOCK_PROFIT_THRESHOLD
      ? Math.floor((totalVillageProfit - TRANSPORT_UNLOCK_PROFIT_THRESHOLD) / VILLAGE_PROFIT_UNIT) + 1
      : 0;
    const unlockedMilestones = VILLAGE_MILESTONES.filter((milestone) => totalVillageProfit >= milestone.threshold);
    const latestMilestone = unlockedMilestones.length > 0 ? unlockedMilestones[unlockedMilestones.length - 1] : null;
    const nextMilestone = VILLAGE_MILESTONES.find((milestone) => totalVillageProfit < milestone.threshold) || null;
    const previousThreshold = latestMilestone ? latestMilestone.threshold : 0;
    const nextThreshold = nextMilestone ? nextMilestone.threshold : previousThreshold + 1;
    const phaseProgress = nextMilestone
      ? Math.min(100, Math.floor(((totalVillageProfit - previousThreshold) / Math.max(1, nextThreshold - previousThreshold)) * 100))
      : 100;
    const villagePhaseLabel = latestMilestone ? latestMilestone.phase : "第0段階: 未開拓";
    const recentUnlockedMilestones = unlockedMilestones.slice(-6).reverse();
    const isMilestoneUnlocked = (threshold) => totalVillageProfit >= threshold;
    const visibleVillageContributors = villageContributors.filter((entry) => entry.profit > 0);
    const statueContributors = villageContributors.filter((entry) => entry.profit > STATUE_PROFIT_THRESHOLD);
    const villageStatueSlots = Array.from({ length: Math.min(8, statueContributors.length) }, (_, idx) => {
      const row = Math.floor(idx / 4);
      const col = idx % 4;
      return {
        left: 36 + col * 11 + (row % 2 === 1 ? 2.2 : 0),
        bottom: 23 + row * 7.6,
      };
    });
    const villageStatues = statueContributors
      .slice(0, villageStatueSlots.length)
      .map((entry, idx) => ({
        ...entry,
        left: villageStatueSlots[idx].left,
        bottom: villageStatueSlots[idx].bottom,
      }));

    const milestoneFeatures = [
      { threshold: 50000, left: 31, bottom: 25, glyph: "看", title: "始まりの看板", bg: "#fef3c7", fg: "#111827" },
      { threshold: 100000, left: 24, bottom: 24, glyph: "火", title: "焚き火とテント", bg: "#fb923c", fg: "#111827" },
      { threshold: 150000, left: 40, bottom: 24, glyph: "井", title: "古びた井戸", bg: "#bfdbfe", fg: "#111827" },
      { threshold: 200000, left: 51, bottom: 22, glyph: "菜", title: "家庭菜園", bg: "#86efac", fg: "#111827" },
      { threshold: 250000, left: 62, bottom: 23, glyph: "倉", title: "道具置き場", bg: "#d6d3d1", fg: "#111827" },
      { threshold: 300000, left: 24, bottom: 29, glyph: "家", title: "木の家", bg: "#f5f5f4", fg: "#111827" },
      { threshold: 350000, left: 46, bottom: 18, glyph: "道", title: "土の道", bg: "#ca8a04", fg: "#111827" },
      { threshold: 400000, left: 80, bottom: 17, glyph: "柵", title: "木の柵", bg: "#92400e", fg: "#ffffff" },
      { threshold: 450000, left: 37, bottom: 20, glyph: "人", title: "2人目の村人", bg: "#fca5a5", fg: "#111827" },
      { threshold: 500000, left: 46, bottom: 29, glyph: "長", title: "村長の家", bg: "#fef08a", fg: "#111827" },

      { threshold: 550000, left: 82, bottom: 37, glyph: "祠", title: "小さな祠", bg: "#f5d0fe", fg: "#111827" },
      { threshold: 600000, left: 68, bottom: 23, glyph: "鶏", title: "鶏小屋", bg: "#ffffff", fg: "#111827" },
      { threshold: 650000, left: 58, bottom: 20, glyph: "灯", title: "松明の街灯", bg: "#f59e0b", fg: "#111827" },
      { threshold: 700000, left: 20, bottom: 28, glyph: "橋", title: "石造りの橋", bg: "#cbd5e1", fg: "#111827" },
      { threshold: 750000, left: 63, bottom: 32, glyph: "店", title: "雑貨屋", bg: "#dbeafe", fg: "#111827" },
      { threshold: 800000, left: 56, bottom: 18, glyph: "荷", title: "行商人の荷車", bg: "#fdba74", fg: "#111827" },
      { threshold: 850000, left: 75, bottom: 23, glyph: "花", title: "花壇", bg: "#f9a8d4", fg: "#111827" },
      { threshold: 900000, left: 74, bottom: 33, glyph: "鍛", title: "鍛冶屋", bg: "#9ca3af", fg: "#111827" },
      { threshold: 950000, left: 22, bottom: 36, glyph: "車", title: "水車小屋", bg: "#bfdbfe", fg: "#111827" },
      { threshold: 1000000, left: 52, bottom: 28, glyph: "泉", title: "中央噴水", bg: "#93c5fd", fg: "#111827" },

      { threshold: 1050000, left: 36, bottom: 31, glyph: "酒", title: "酒場", bg: "#fca5a5", fg: "#111827" },
      { threshold: 1100000, left: 58, bottom: 25, glyph: "板", title: "掲示板", bg: "#e7e5e4", fg: "#111827" },
      { threshold: 1150000, left: 47, bottom: 16, glyph: "石", title: "石畳の道", bg: "#d1d5db", fg: "#111827" },
      { threshold: 1200000, left: 82, bottom: 22, glyph: "果", title: "果樹園", bg: "#84cc16", fg: "#111827" },
      { threshold: 1250000, left: 46, bottom: 20, glyph: "屋", title: "料理人の屋台", bg: "#fdba74", fg: "#111827" },
      { threshold: 1300000, left: 60, bottom: 40, glyph: "塔", title: "時計塔", bg: "#cbd5e1", fg: "#111827" },
      { threshold: 1350000, left: 31, bottom: 38, glyph: "本", title: "図書室", bg: "#ddd6fe", fg: "#111827" },
      { threshold: 1400000, left: 54, bottom: 24, glyph: "像", title: "開拓者の像", bg: "#e5e7eb", fg: "#111827" },
      { threshold: 1450000, left: 79, bottom: 23, glyph: "馬", title: "厩舎", bg: "#fed7aa", fg: "#111827" },
      { threshold: 1500000, left: 89, bottom: 30, glyph: "門", title: "見張り塔と門", bg: "#cbd5e1", fg: "#111827" },

      { threshold: 1550000, left: 25, bottom: 43, glyph: "薬", title: "薬草園と診療所", bg: "#86efac", fg: "#111827" },
      { threshold: 1600000, left: 44, bottom: 43, glyph: "学", title: "学問所", bg: "#bfdbfe", fg: "#111827" },
      { threshold: 1650000, left: 67, bottom: 41, glyph: "服", title: "仕立て屋", bg: "#f9a8d4", fg: "#111827" },
      { threshold: 1700000, left: 84, bottom: 47, glyph: "魔", title: "魔術師の塔", bg: "#c4b5fd", fg: "#111827" },
      { threshold: 1750000, left: 50, bottom: 17, glyph: "劇", title: "劇場", bg: "#fca5a5", fg: "#111827" },
      { threshold: 1800000, left: 44, bottom: 30, glyph: "邸", title: "豪邸", bg: "#f8fafc", fg: "#111827" },
      { threshold: 1850000, left: 74, bottom: 17, glyph: "庫", title: "大倉庫", bg: "#d6d3d1", fg: "#111827" },
      { threshold: 1900000, left: 33, bottom: 18, glyph: "湯", title: "公衆浴場", bg: "#67e8f9", fg: "#111827" },
      { threshold: 1950000, left: 16, bottom: 58, glyph: "祝", title: "お祝い花火", bg: "#fde68a", fg: "#111827" },
      { threshold: 2000000, left: 82, bottom: 44, glyph: "城", title: "迎賓館", bg: "#e2e8f0", fg: "#111827" },
      ...ADVANCED_VILLAGE_DEVELOPMENTS.map((development, idx) => ({
        threshold: ADVANCED_VILLAGE_MILESTONE_START + idx * ADVANCED_VILLAGE_MILESTONE_STEP,
        left: development.left,
        bottom: development.bottom,
        glyph: development.glyph,
        title: development.title,
        bg: development.bg,
        fg: development.fg
      })),
    ];
    const unlockedAdvancedMilestoneFeatures = milestoneFeatures.filter(
      (feature) => feature.threshold >= ADVANCED_VILLAGE_MILESTONE_START && isMilestoneUnlocked(feature.threshold)
    );
    const advancedDevelopmentCount = unlockedAdvancedMilestoneFeatures.length;
    const advancedDevelopmentTotal = ADVANCED_VILLAGE_DEVELOPMENTS.length;
    const advancedIllustrationSlots = ADVANCED_VILLAGE_DEVELOPMENTS.map((_, idx) => {
      const row = Math.floor(idx / 6);
      const col = idx % 6;
      return {
        left: 33 + col * 10.6 + (row % 2 === 1 ? 1.6 : 0),
        bottom: 22 + row * 7.1
      };
    });
    const unlockedAdvancedIllustrations = unlockedAdvancedMilestoneFeatures.map((feature, idx) => ({
      ...feature,
      left: advancedIllustrationSlots[idx]?.left ?? feature.left,
      bottom: advancedIllustrationSlots[idx]?.bottom ?? Math.max(22, Math.min(58, feature.bottom))
    }));
    const advancedIllustrationProfiles = [
      { width: 34, height: 24, wallTop: '#e8eef7', wallBottom: '#cbd9ea', roof: '#334155', window: '#bfdbfe', accent: '#475569', type: 'civic' },
      { width: 36, height: 22, wallTop: '#f3efe2', wallBottom: '#d6ccb2', roof: '#7c2d12', window: '#fde68a', accent: '#92400e', type: 'market' },
      { width: 30, height: 28, wallTop: '#dbe7f6', wallBottom: '#b8c9de', roof: '#1f2937', window: '#93c5fd', accent: '#334155', type: 'tower' },
      { width: 32, height: 24, wallTop: '#d7efe0', wallBottom: '#afd4c1', roof: '#166534', window: '#bbf7d0', accent: '#15803d', type: 'plant' },
      { width: 38, height: 20, wallTop: '#e9ecf3', wallBottom: '#cfd6e2', roof: '#374151', window: '#c4d4e6', accent: '#4b5563', type: 'transit' },
      { width: 34, height: 23, wallTop: '#f2e7f7', wallBottom: '#d6c0e4', roof: '#6d28d9', window: '#ddd6fe', accent: '#7c3aed', type: 'culture' },
    ];

    const villagerName = visibleVillageContributors[1]?.userName || visibleVillageContributors[0]?.userName || "村人A";
    const villagerCharType = visibleVillageContributors[1]?.charInfo?.charType || visibleVillageContributors[0]?.charInfo?.charType || "merchant";
    const villagerComment = latestMilestone
      ? `「${latestMilestone.title} が できたよ。${latestMilestone.comment}」`
      : "「まずは 5万G ためて、かんばんを 立てよう！」";

    const totalHouses = Math.min(36, Math.floor(totalVillagePoints * 1.3));
    const totalFacilities = Math.min(14, Math.floor(totalVillagePoints / 3));
    const totalTowers = Math.min(6, Math.floor(totalVillagePoints / 8));
    const totalVehicles = Math.min(4, Math.floor(totalVillagePoints / 6));
    const totalWalkers = Math.min(7, Math.floor(totalVillagePoints / 4));
    const totalFields = Math.min(16, Math.floor(totalVillagePoints / 2));
    const totalTrees = Math.min(70, Math.floor(totalVillagePoints * 2));
    const totalSmokeStacks = Math.min(8, Math.floor(totalVillagePoints / 3));
    const totalBoats = totalVillageProfit >= 500000
      ? Math.max(1, Math.min(3, Math.floor(totalVillagePoints / 10)))
      : 0;
    const totalWindmills = Math.min(3, Math.floor(totalVillagePoints / 11));
    const totalLamps = Math.min(14, Math.floor(totalVillagePoints / 2));
    const totalWaterSparkles = Math.min(24, Math.floor(totalVillagePoints / 2));
    const totalRoadStones = Math.min(84, Math.floor(totalVillagePoints * 2));
    const totalFences = Math.min(30, Math.floor(totalVillagePoints * 1.2));
    const totalFlowerBeds = Math.min(22, Math.floor(totalVillagePoints / 2));
    const totalCanalReeds = Math.min(20, Math.floor(totalVillagePoints / 2));
    const totalBirds = Math.min(7, Math.floor(totalVillagePoints / 5));
    const totalBanners = Math.min(10, Math.floor(totalVillagePoints / 4));
    const totalRoofFlags = Math.min(10, Math.floor(totalVillagePoints / 5));
    const totalMidrise = Math.min(18, Math.floor(buildingGrowthPoints * 0.7));
    const totalHighrise = Math.min(8, Math.floor(buildingGrowthPoints / 6));
    const totalCars = Math.min(12, Math.floor(totalVillagePoints / 2));
    const totalServiceVehicles = Math.min(5, Math.floor(totalVillagePoints / 5));
    const totalUtilityPoles = Math.min(12, Math.floor(totalVillagePoints / 3));
    const totalPlazaTrees = Math.min(12, Math.floor(totalVillagePoints / 3));
    const totalCrosswalks = totalVillagePoints >= 9 ? 2 : totalVillagePoints >= 4 ? 1 : 0;
    const constructionSiteCount = Math.min(4, Math.floor(totalVillagePoints / 6));
    const hasAirship = totalVillageProfit >= 1000000;
    const hasCastle = totalVillageProfit >= 2000000;
    const hasBridgeGuards = totalVillagePoints >= 14;
    const hasMarket = totalVillagePoints >= 11;
    const hasNightGlow = totalVillagePoints >= 18 && cityLightLevel > 0.08;
    const hasHarbor = totalVillagePoints >= 14;
    const hasRiverwalk = totalVillagePoints >= 10;
    const hasTransitHub = totalVillagePoints >= 22;
    const villageClockHour = Math.floor(villageHour) % 24;
    const villageClockMinute = Math.floor((villageHour % 1) * 60);
    const villageClockLabel = `${String(villageClockHour).padStart(2, '0')}:${String(villageClockMinute).padStart(2, '0')}`;
    const kairoBlockCount = Math.min(26, Math.floor(buildingGrowthPoints * 1.1));
    const kairoCitizenCount = Math.min(18, Math.floor(totalVillagePoints * 0.8));
    const kairoVehicleCount = Math.min(16, Math.floor(totalVillagePoints * 0.7));
    const kairoServiceCount = Math.min(6, totalServiceVehicles);
    const kairoBackRoadVehicleCount = kairoVehicleCount > 0
      ? Math.max(1, Math.min(6, Math.floor(kairoVehicleCount * 0.45)))
      : 0;
    const kairoTrafficVehicles = [
      ...Array.from({ length: kairoVehicleCount }, (_, idx) => ({
        id: `main-${idx}`,
        direction: idx % 2 === 0 ? 'kairo-drive-lr' : 'kairo-drive-rl',
        bottom: idx % 2 === 0 ? 18.1 : 39.2,
        delay: idx * 0.8,
        duration: 8 + (idx % 4) * 1.2,
        scaleFactor: 1,
        zIndex: 30,
        colorIdx: idx
      })),
      ...Array.from({ length: kairoBackRoadVehicleCount }, (_, idx) => ({
        id: `back-${idx}`,
        direction: idx % 2 === 0 ? 'kairo-drive-rl' : 'kairo-drive-lr',
        bottom: 51.8 + ((idx % 3) - 1) * 0.2,
        delay: idx * 1.1 + 0.4,
        duration: 10 + (idx % 3) * 1.3,
        scaleFactor: 0.78,
        zIndex: 24,
        colorIdx: idx + kairoVehicleCount
      }))
    ];
    const kairoPopulation = totalHouses * 5 + totalMidrise * 18 + totalHighrise * 36;
    const kairoJobs = totalFacilities * 16 + totalMidrise * 10 + totalHighrise * 18;
    const kairoSatisfaction = totalVillagePoints > 0
      ? Math.min(99, 40 + unlockedMilestones.length * 2 + Math.floor(totalMidrise / 2))
      : 0;
    const hasVillageDevelopment = totalVillagePoints > 0;
    const villageProfitLabel = totalVillageProfit > 0 ? formatG(totalVillageProfit) : "—";
    const villageTax = totalVillageProfit > 0 ? Math.round(totalVillageProfit * 0.03 + kairoPopulation * 120) : 0;
    const villageTaxLabel = villageTax > 0 ? formatG(villageTax) : "—";
    const villageLandMinX = 30;
    const villageLandMaxX = 92;
    const cityLandMinX = 32;
    const cityLandMaxX = 92;
    const isVillageLandSlot = (left) => left >= villageLandMinX && left <= villageLandMaxX;
    const isCityLandSlot = (left) => left >= cityLandMinX && left <= cityLandMaxX;
    const kairoBuildingProfiles = [
      { type: 'residence', wallTop: '#f5f7fb', wallBottom: '#dce6f3', roof: '#7f5a35', windowOn: '#f1d882', windowOff: '#94adca', accent: '#4b5563' },
      { type: 'apartment', wallTop: '#e8eef7', wallBottom: '#cdd9e8', roof: '#334155', windowOn: '#d8e8ff', windowOff: '#8ca5bf', accent: '#374151' },
      { type: 'office', wallTop: '#d9e2ef', wallBottom: '#b7c6da', roof: '#1f2937', windowOn: '#bcd8ff', windowOff: '#7ea0c4', accent: '#475569' },
      { type: 'shop', wallTop: '#fde6e6', wallBottom: '#efcaca', roof: '#b91c1c', windowOn: '#ffe49a', windowOff: '#c4d4e5', accent: '#7f1d1d' },
      { type: 'factory', wallTop: '#d7d9df', wallBottom: '#b4b9c4', roof: '#3f3f46', windowOn: '#d5e5ff', windowOff: '#8ea0b5', accent: '#52525b' }
    ];
    const kairoPlotRows = [
      { bottom: 24.2, cols: 4, start: 34.2, gap: 14.0, baseHeight: 8.4, scale: 0.98 },
      { bottom: 42.4, cols: 4, start: 35.0, gap: 13.8, baseHeight: 8.9, scale: 0.94 },
      { bottom: 54.4, cols: 4, start: 34.4, gap: 14.0, baseHeight: 9.5, scale: 0.9 },
      { bottom: 66.2, cols: 4, start: 35.2, gap: 13.6, baseHeight: 10.1, scale: 0.86 },
    ];
    const kairoVerticalRoads = [
      { center: 41, width: 3.2 },
      { center: 55, width: 3.2 },
      { center: 69, width: 3.2 },
    ].map((road, idx) => ({
      ...road,
      id: idx,
      left: road.center - road.width / 2
    }));
    const kairoPlotSlots = kairoPlotRows.flatMap((rowCfg, rowIdx) =>
      Array.from({ length: rowCfg.cols }, (_, colIdx) => ({
        row: rowIdx,
        left: rowCfg.start + colIdx * rowCfg.gap,
        bottom: rowCfg.bottom,
        baseHeight: rowCfg.baseHeight,
        scale: rowCfg.scale,
      }))
    ).filter((slot) =>
      isCityLandSlot(slot.left) &&
      kairoVerticalRoads.every((road) => Math.abs(slot.left - road.center) >= road.width / 2 + 4.2)
    );
    const kairoPlottedCount = Math.min(kairoBlockCount, kairoPlotSlots.length);
    const lampLaneCount = Math.max(1, Math.ceil(totalLamps / 2));

    const houseSlots = Array.from({ length: 36 }, (_, i) => {
      const row = Math.floor(i / 9);
      const col = i % 9;
      return { left: 31 + col * 7 + (row % 2 === 1 ? 1.6 : 0), bottom: 16 + row * 8, row };
    }).filter((slot) => isVillageLandSlot(slot.left));

    const facilitySlots = Array.from({ length: 14 }, (_, i) => {
      const row = Math.floor(i / 7);
      const col = i % 7;
      return { left: 33 + col * 8.7 + (row % 2 === 1 ? 1.5 : 0), bottom: 42 + row * 11 };
    }).filter((slot) => isVillageLandSlot(slot.left));

    const towerSlots = [
      { left: 33, bottom: 57 },
      { left: 44, bottom: 60 },
      { left: 55, bottom: 62 },
      { left: 66, bottom: 60 },
      { left: 77, bottom: 59 },
      { left: 88, bottom: 63 },
    ].filter((slot) => isVillageLandSlot(slot.left));

    const fieldSlots = Array.from({ length: 16 }, (_, i) => {
      const row = Math.floor(i / 4);
      const col = i % 4;
      const palette = ['#8ea74f', '#779643', '#9ea85a', '#6f8f3d'];
      return {
        left: 31 + col * 14 + (row % 2 === 1 ? 2.6 : 0),
        bottom: 14 + row * 7.4,
        width: 11 + ((i * 3) % 3),
        height: 5 + (i % 2),
        color: palette[i % palette.length]
      };
    });

    const treeSlots = Array.from({ length: 70 }, (_, i) => {
      const band = Math.floor(i / 14);
      const col = i % 14;
      return {
        left: 3 + col * 7 + (band % 2 === 1 ? 2.6 : 0),
        bottom: 24 + band * 5.8 + ((col + band) % 3 === 0 ? 0.8 : 0),
        scale: 0.7 + band * 0.08 + ((col % 3) * 0.03)
      };
    });

    const cloudSlots = [
      { top: 7, size: 70, delay: '0s', duration: '44s', opacity: 0.42 },
      { top: 11, size: 55, delay: '-10s', duration: '39s', opacity: 0.35 },
      { top: 5, size: 85, delay: '-20s', duration: '52s', opacity: 0.3 },
      { top: 14, size: 62, delay: '-28s', duration: '41s', opacity: 0.37 }
    ];

    const meadowSlots = Array.from({ length: 24 }, (_, i) => {
      const row = Math.floor(i / 6);
      const col = i % 6;
      return {
        left: 28 + col * 11 + (row % 2 === 0 ? 1.4 : 0),
        bottom: 13.5 + row * 4.2,
        width: 8 + (i % 3),
        height: 2 + (i % 2),
        opacity: 0.18 + row * 0.05
      };
    });

    const roadStoneSlots = Array.from({ length: 84 }, (_, i) => {
      const upperLane = i % 2 === 1;
      return {
        left: 2 + ((i * 7) % 96),
        bottom: upperLane ? 39.2 + ((i % 3) - 1) * 0.3 : 18 + ((i % 3) - 1) * 0.35,
        width: 2 + (i % 2),
        opacity: 0.2 + (i % 4) * 0.12
      };
    });

    const fenceSlots = Array.from({ length: 30 }, (_, i) => {
      const lane = i < 16 ? 'upper' : 'lower';
      const idx = lane === 'upper' ? i : i - 16;
      return {
        left: lane === 'upper' ? 9 + idx * 5.6 : 11 + idx * 7.8,
        bottom: lane === 'upper' ? 29.4 : 15.2,
        lane
      };
    });

    const reedSlots = Array.from({ length: 20 }, (_, i) => ({
      left: 11.5 + ((i * 9) % 14),
      bottom: 4 + ((i * 7) % 54),
      height: 4 + (i % 4),
      delay: `${(i % 6) * 0.18}s`
    }));

    const flowerPalette = ['#fda4af', '#fde68a', '#93c5fd', '#c4b5fd', '#f9a8d4', '#fdba74'];
    const flowerSlots = Array.from({ length: 24 }, (_, i) => {
      const row = Math.floor(i / 6);
      const col = i % 6;
      return {
        left: 26 + col * 11.2 + (row % 2 === 1 ? 1.7 : 0),
        bottom: 14 + row * 3.4 + (i % 2) * 0.4,
        color: flowerPalette[i % flowerPalette.length],
        size: 2 + (i % 2)
      };
    });

    const birdSlots = [
      { top: 13, delay: '0s', duration: '24s', scale: 1 },
      { top: 10, delay: '-3s', duration: '27s', scale: 0.85 },
      { top: 15, delay: '-7s', duration: '29s', scale: 0.9 },
      { top: 12, delay: '-12s', duration: '25s', scale: 0.8 },
      { top: 8, delay: '-16s', duration: '31s', scale: 0.95 },
      { top: 17, delay: '-20s', duration: '26s', scale: 0.75 },
      { top: 11, delay: '-24s', duration: '30s', scale: 0.88 },
    ];

    const midriseSlots = Array.from({ length: 18 }, (_, i) => {
      const row = Math.floor(i / 6);
      const col = i % 6;
      return {
        left: 31 + col * 8.6 + (row % 2 === 1 ? 1.8 : 0),
        bottom: 25.5 + row * 5.1,
        width: 16 + (i % 3) * 2,
        height: 24 + row * 6 + (i % 3) * 2,
        roof: ['#475569', '#1f2937', '#7c2d12', '#0f766e'][i % 4],
        wall: ['#dbe6f3', '#f1f5f9', '#d6dee9', '#e5e7eb'][i % 4],
      };
    }).filter((slot) => isVillageLandSlot(slot.left));

    const highriseSlots = [
      { left: 35, bottom: 43.2, width: 20, height: 50, wall: '#cbd5e1', roof: '#1e293b' },
      { left: 47.5, bottom: 43.4, width: 18, height: 58, wall: '#dbe5f0', roof: '#334155' },
      { left: 60.5, bottom: 43.8, width: 20, height: 54, wall: '#d1d9e6', roof: '#1f2937' },
      { left: 72.5, bottom: 43.6, width: 17, height: 62, wall: '#cfd8e6', roof: '#374151' },
      { left: 83, bottom: 42.8, width: 15, height: 46, wall: '#dbe2ee', roof: '#475569' },
      { left: 32, bottom: 42.7, width: 16, height: 44, wall: '#d6dee9', roof: '#334155' },
      { left: 55, bottom: 50.2, width: 14, height: 42, wall: '#d9e2ef', roof: '#1f2937' },
      { left: 40.5, bottom: 50.2, width: 14, height: 40, wall: '#d9e2ef', roof: '#1f2937' },
    ].filter((slot) => isVillageLandSlot(slot.left));

    const carTrafficSlots = Array.from({ length: 12 }, (_, i) => ({
      lane: i % 2 === 0 ? 'lower' : 'upper',
      delay: `${i * 0.9}s`,
      duration: `${9 + (i % 4) * 1.4}s`,
      color: ['#1d4ed8', '#dc2626', '#f59e0b', '#0f766e', '#334155'][i % 5]
    }));

    const serviceVehicleSlots = Array.from({ length: 5 }, (_, i) => ({
      delay: `${i * 1.4}s`,
      duration: `${11 + i * 1.5}s`,
      color: ['#f97316', '#facc15', '#16a34a', '#2563eb', '#ef4444'][i % 5]
    }));

    const utilityPoleSlots = Array.from({ length: 12 }, (_, i) => ({
      left: 18 + i * 6.3,
      bottom: i % 2 === 0 ? 21.8 : 39.6
    }));

    const plazaTreeSlots = Array.from({ length: 12 }, (_, i) => ({
      left: 44 + (i % 4) * 3.6 + (Math.floor(i / 4) % 2 === 1 ? 1 : 0),
      bottom: 30.2 + Math.floor(i / 4) * 2.8
    }));

    const constructionSlots = [
      { left: 33, bottom: 29.5, width: 11, height: 8 },
      { left: 66, bottom: 29.2, width: 11, height: 8 },
      { left: 50, bottom: 45.2, width: 10, height: 7 },
      { left: 78, bottom: 44.7, width: 9, height: 7 },
    ].filter((slot) => isVillageLandSlot(slot.left));

    const cityMapFrameSize = 1.36;
    const cityMapFrameScale = 0.82;
    const cityGroundStartInMap = 0.32;
    const cityGroundMidInMap = cityGroundStartInMap + (1 - cityGroundStartInMap) * 0.45;
    const cityMapTopInStage = (1 - cityMapFrameSize * cityMapFrameScale) / 2;
    const mapToStageStop = (stop) => cityMapTopInStage + stop * cityMapFrameSize * cityMapFrameScale;
    const stageToViewportStop = (stop) => Math.max(0, Math.min(1, 0.5 + (stop - 0.5) * villageZoom));
    const focusHorizonStop = mapToStageStop(cityGroundStartInMap);
    const focusSkyMidStop = focusHorizonStop * 0.62;
    const focusGroundMidStop = mapToStageStop(cityGroundMidInMap);
    const backdropSkyMidStop = stageToViewportStop(focusSkyMidStop);
    const backdropHorizonStop = stageToViewportStop(focusHorizonStop);
    const backdropGroundMidStop = stageToViewportStop(focusGroundMidStop);
    const citySkyTopColor = blendDaySunsetNight('#9bd9ff', '#ffb46f', '#0b1733', twilightWarmth, nightDensity);
    const citySkyMidColor = blendDaySunsetNight('#80c9f6', '#f59d63', '#17345c', twilightWarmth, nightDensity);
    const citySkyHorizonColor = blendDaySunsetNight('#6eb5e4', '#ce7e5f', '#234a74', twilightWarmth, nightDensity);
    const cityGroundTopColor = blendDaySunsetNight('#83c564', '#90a95d', '#2e4e3a', twilightWarmth, nightDensity);
    const cityGroundMidColor = blendDaySunsetNight('#6fb357', '#7d9450', '#293f31', twilightWarmth, nightDensity);
    const cityGroundBottomColor = blendDaySunsetNight('#5c9b47', '#6f8244', '#22352a', twilightWarmth, nightDensity);
    const villageSkyTopColor = blendDaySunsetNight('#b9e2ff', '#ffc47c', '#15254b', twilightWarmth, nightDensity * 0.94);
    const villageSkyMidColor = blendDaySunsetNight('#8dc6ff', '#f6a367', '#214d79', twilightWarmth, nightDensity * 0.94);
    const villageSkyLowColor = blendDaySunsetNight('#6698de', '#c77d61', '#30537c', twilightWarmth, nightDensity * 0.94);
    const villageGroundTopColor = blendDaySunsetNight('#4f8a3f', '#7e7c47', '#2f4b39', twilightWarmth, nightDensity * 0.94);
    const villageGroundBottomColor = blendDaySunsetNight('#3f7034', '#605f35', '#263d31', twilightWarmth, nightDensity * 0.94);
    const villageWideBackgroundGradient = `linear-gradient(180deg, ${villageSkyTopColor} 0%, ${villageSkyMidColor} 22%, ${villageSkyLowColor} 52%, ${villageGroundTopColor} 52%, ${villageGroundBottomColor} 100%)`;
    const kairoCitySkyGradient = `linear-gradient(180deg, ${citySkyTopColor} 0%, ${citySkyMidColor} 40%, ${citySkyHorizonColor} 62%, transparent 100%)`;
    const kairoMapBaseColor = blendDaySunsetNight('#7ac1ee', '#bf7f57', '#203a60', twilightWarmth * 0.76, nightDensity * 0.92);
    const gradientStopPct = (stop) => `${(stop * 100).toFixed(2)}%`;
    const buildCityBaseGradient = (skyMidStop, horizonStop, groundMidStop) =>
      `linear-gradient(180deg,
        ${citySkyTopColor} 0%,
        ${citySkyMidColor} ${gradientStopPct(skyMidStop)},
        ${citySkyHorizonColor} ${gradientStopPct(horizonStop)},
        ${cityGroundTopColor} ${gradientStopPct(horizonStop)},
        ${cityGroundMidColor} ${gradientStopPct(groundMidStop)},
        ${cityGroundBottomColor} 100%)`;
    const kairoFocusGradient = buildCityBaseGradient(focusSkyMidStop, focusHorizonStop, focusGroundMidStop);
    const kairoZoomBackdropGradient = buildCityBaseGradient(backdropSkyMidStop, backdropHorizonStop, backdropGroundMidStop);
    const isCityOnlyZoom = villageZoom <= 0.9;
    const isVillageZoomDefault = Math.abs(villageZoom - 0.9) < 0.001;
    const cityBuildingScale = isVillageZoomDefault ? 0.88 : 1;
    const cityVehicleScale = isVillageZoomDefault ? 0.86 : 1;
    const kairoMountainLayers = [
      {
        bottom: 55.8,
        height: 24.5,
        opacity: 0.42,
        colorTop: '#dde9f3',
        colorBottom: '#adc3d4',
        ridge: 'polygon(0% 100%, 5% 82%, 11% 90%, 18% 70%, 25% 86%, 34% 54%, 43% 76%, 50% 50%, 58% 78%, 66% 58%, 74% 82%, 83% 62%, 90% 79%, 96% 66%, 100% 74%, 100% 100%)',
        snowRidge: 'polygon(18% 70%, 24% 82%, 30% 70%, 34% 54%, 39% 73%, 45% 66%, 50% 50%, 56% 74%, 61% 68%, 66% 58%, 72% 79%, 77% 72%, 83% 62%, 88% 76%, 92% 71%, 86% 60%, 79% 58%, 74% 74%, 67% 52%, 61% 60%, 56% 69%, 50% 46%, 45% 62%, 40% 66%, 34% 50%, 28% 68%, 23% 64%)'
      },
      {
        bottom: 52.3,
        height: 27.2,
        opacity: 0.54,
        colorTop: '#cadced',
        colorBottom: '#90adc3',
        ridge: 'polygon(0% 100%, 4% 76%, 11% 86%, 19% 55%, 27% 74%, 35% 48%, 43% 69%, 52% 40%, 61% 70%, 70% 45%, 79% 67%, 88% 42%, 95% 63%, 100% 53%, 100% 100%)',
        snowRidge: 'polygon(19% 55%, 24% 68%, 30% 61%, 35% 48%, 41% 63%, 46% 56%, 52% 40%, 58% 65%, 64% 56%, 70% 45%, 76% 60%, 82% 54%, 88% 42%, 93% 58%, 87% 50%, 81% 47%, 76% 55%, 70% 41%, 64% 50%, 58% 61%, 52% 37%, 46% 50%, 41% 57%, 35% 44%, 30% 53%, 24% 64%)'
      },
      {
        bottom: 49.6,
        height: 25.6,
        opacity: 0.65,
        colorTop: '#a5bfd2',
        colorBottom: '#6f8ea8',
        ridge: 'polygon(0% 100%, 7% 79%, 14% 90%, 23% 59%, 31% 81%, 41% 50%, 50% 78%, 59% 48%, 68% 73%, 77% 45%, 86% 68%, 94% 51%, 100% 64%, 100% 100%)'
      },
      {
        bottom: 46.7,
        height: 22.8,
        opacity: 0.73,
        colorTop: '#89a3bb',
        colorBottom: '#5f7b92',
        ridge: 'polygon(0% 100%, 8% 85%, 17% 92%, 28% 70%, 37% 86%, 47% 62%, 57% 84%, 66% 61%, 76% 82%, 86% 64%, 94% 78%, 100% 69%, 100% 100%)'
      }
    ];
    const kairoTerraceSlots = Array.from({ length: 22 }, (_, idx) => {
      const row = Math.floor(idx / 6);
      const col = idx % 6;
      return {
        left: 29 + col * 10.7 + (row % 2 === 1 ? 1.8 : 0),
        bottom: 23.2 + row * 4.8 + ((idx % 3) - 1) * 0.28,
        width: 7.8 + (idx % 3) * 1.2,
        height: 2.1 + (idx % 2) * 0.65,
        opacity: 0.14 + row * 0.05,
        tint: idx % 2 === 0 ? '#89ba61' : '#78aa54'
      };
    });
    const kairoForestLineSlots = Array.from({ length: 26 }, (_, idx) => ({
      left: 27 + idx * 2.8 + (idx % 4 === 0 ? 0.4 : 0),
      bottom: 44.4 + (idx % 3 === 0 ? 0.45 : 0),
      width: 1.9 + (idx % 3) * 0.4,
      height: 2.7 + (idx % 4) * 0.45,
      dark: idx % 2 === 0
    }));
    const kairoRockSlots = Array.from({ length: 17 }, (_, idx) => ({
      left: idx < 8 ? 24.4 + idx * 0.52 : 5.1 + (idx - 8) * 2.35,
      bottom: idx < 8 ? 9 + (idx % 3) * 6.8 : 8.4 + ((idx - 8) % 6) * 8.8,
      width: idx < 8 ? 0.56 : 1 + ((idx + 1) % 2) * 0.35,
      height: idx < 8 ? 1 : 1.2 + (idx % 3) * 0.2,
      opacity: idx < 8 ? 0.38 : 0.26
    }));
    const sunCoreOpacity = Math.max(0.14, 0.24 + (1 - nightDensity) * 0.58);
    const sunHaloOpacity = Math.max(0.08, 0.1 + (1 - nightDensity) * 0.36 + twilightWarmth * 0.08);
    const moonOpacity = Math.max(0, Math.min(0.74, nightDensity * 0.76 - dawnRise * 0.2));
    const cityWindowGlowOpacity = lightDisplayGate * Math.min(1, 0.4 + cityLightLevel * 0.86);
    const cityLampGlowOpacity = lightDisplayGate * Math.min(1, 0.42 + cityLightLevel * 0.88);
    const cityVehicleLightOpacity = lightDisplayGate * Math.min(1, 0.38 + cityLightLevel * 0.84);
    const cityNightBloomOpacity = lightDisplayGate * Math.max(0.3, 0.22 + cityLightLevel * 0.96);
    const citySoftHaloBoost = lightDisplayGate * Math.min(1, 0.32 + cityLightLevel * 0.84);
    const cityLampCoreOpacity = lightDisplayGate * (0.38 + cityLightLevel * 0.62);
    const cityLampHeadOpacity = lightDisplayGate * (0.62 + cityLightLevel * 0.38);
    const cityVehicleHeadDotOpacity = lightDisplayGate * (0.48 + cityVehicleLightOpacity * 0.52);
    const cityVehicleTailDotOpacity = lightDisplayGate * (0.35 + cityVehicleLightOpacity * 0.65);
    const cityServiceBeaconOpacity = lightDisplayGate * (0.4 + cityVehicleLightOpacity * 0.6);
    const kairoBuildingBloomSlots = Array.from({ length: kairoPlottedCount }, (_, idx) => {
      const slot = kairoPlotSlots[idx];
      if (!slot) return null;
      const kind = idx % 5;
      const skylineBoost = Math.floor(totalHighrise / 3);
      const width = (7 + (kind % 2) * 1.1) * slot.scale;
      const height = Math.min(
        14.8,
        slot.baseHeight + (kind % 3) * 0.8 + (slot.row >= 2 ? skylineBoost * 0.6 : skylineBoost * 0.3)
      );
      return {
        id: idx,
        left: slot.left,
        bottom: slot.bottom + Math.max(2.8, height * 0.24),
        width: Math.max(8.2, width * 1.18),
        height: Math.max(6.4, height * 0.52),
        opacity: cityNightBloomOpacity * (0.58 + ((idx % 4) * 0.09))
      };
    }).filter(Boolean);
    const kairoLampBloomSlots = Array.from({ length: Math.min(16, 4 + totalLamps) }, (_, idx) => ({
      id: idx,
      left: 12 + idx * 5.2,
      bottom: idx % 2 === 0 ? 20.4 : 38.9,
      opacity: cityLampGlowOpacity * (0.92 + (idx % 3) * 0.08)
    }));
    const kairoAdvancedBloomSlots = unlockedAdvancedIllustrations.map((feature, idx) => ({
      id: idx,
      left: feature.left,
      bottom: feature.bottom + 4.2,
      opacity: cityNightBloomOpacity * (0.52 + (idx % 3) * 0.08)
    }));

    return (
      <div className="space-y-4 animate-fadeIn p-4 pb-20">
        <DqWindow title="かいえんたい村">
          <div className="mt-1 mb-3 text-[13px] leading-relaxed">
            りえき <span className="text-yellow-200">{villageProfitLabel}</span> / {formatG(MAX_VILLAGE_PROFIT_TARGET)}
            <span className="ml-2 text-gray-300">({unlockedMilestones.length} / {VILLAGE_MILESTONES.length} イベント)</span>
          </div>
          <div className="mb-3 text-[11px] text-gray-300">
            げんざい: <span className="text-yellow-200">{villagePhaseLabel}</span>
            {nextMilestone && (
              <span className="ml-2">
                つぎ: <span className="text-white">{Math.floor(nextMilestone.threshold / 10000)}万G で {nextMilestone.title}</span>
              </span>
            )}
          </div>

          <div className="relative h-[420px] border-[2px] border-white overflow-hidden">
            <div className="absolute inset-0 kairo-zoom-backdrop" style={{ background: kairoZoomBackdropGradient }} />
            <div className="absolute top-2 left-1/2 -translate-x-1/2 z-[320] flex items-center gap-1">
              <button
                onClick={() => setVillageZoom((prev) => Math.max(0.9, Math.round((prev - 0.1) * 10) / 10))}
                className="bg-black/80 border border-white/80 w-7 h-7 text-white text-[14px] leading-none hover:bg-white/20"
              >
                -
              </button>
              <button
                onClick={() => setVillageZoom(0.9)}
                className="bg-black/80 border border-white/80 px-2 h-7 text-white text-[11px] leading-none hover:bg-white/20"
              >
                {villageZoom.toFixed(1)}x
              </button>
              <button
                onClick={() => setVillageZoom((prev) => Math.min(2.5, Math.round((prev + 0.1) * 10) / 10))}
                className="bg-black/80 border border-white/80 w-7 h-7 text-white text-[14px] leading-none hover:bg-white/20"
              >
                +
              </button>
            </div>

            <div
              className="absolute inset-0 village-zoom-stage"
              style={{
                transform: `scale(${villageZoom})`,
                transformOrigin: 'center center',
                transition: 'transform 160ms ease-out, filter 220ms linear',
                filter: `brightness(${villageStageBrightness.toFixed(3)}) saturate(${villageStageSaturation.toFixed(3)})`
              }}
            >
              <div className="absolute inset-0 pointer-events-none z-[6] kairo-day-cycle-haze" style={{ opacity: twilightWarmth * 0.92 }} />
              <div className="absolute inset-0 pointer-events-none z-[7] kairo-day-cycle-night" style={{ opacity: nightDensity * 0.76 }} />
              {Array.from({ length: 11 }).map((_, idx) => (
                <div
                  key={`kairo-night-star-${idx}`}
                  className="absolute rounded-full bg-white pointer-events-none"
                  style={{
                    left: `${8 + idx * 8.6 + (idx % 2 === 0 ? 1.8 : 0)}%`,
                    top: `${5 + (idx % 4) * 3.6}%`,
                    width: `${idx % 3 === 0 ? 2 : 1}px`,
                    height: `${idx % 3 === 0 ? 2 : 1}px`,
                    opacity: Math.max(0, nightDensity * 0.68 - (idx % 3) * 0.08),
                    zIndex: 8
                  }}
                />
              ))}
              {!isCityOnlyZoom && (
                <>
            <div
              className="absolute inset-0"
              style={{
                background: villageWideBackgroundGradient
              }}
            />
            <div className="absolute left-[11%] top-[7%] w-24 h-24 rounded-full bg-[#fff7cc]/40 blur-[2px]" style={{ opacity: sunCoreOpacity }} />
            <div className="absolute left-[9%] top-[6%] w-32 h-32 rounded-full bg-[#fff7cc]/20 blur-[10px]" style={{ opacity: sunHaloOpacity }} />
            <div className="absolute right-[13%] top-[9%] w-16 h-16 rounded-full bg-[#dbeafe]/55 border border-white/50" style={{ opacity: moonOpacity }} />
            <div className="absolute right-[11%] top-[8%] w-24 h-24 rounded-full bg-[#dbeafe]/20 blur-[8px]" style={{ opacity: moonOpacity * 0.85 }} />
            <div className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-white/16 via-white/6 to-transparent" />

            {cloudSlots.map((cloud, idx) => (
              <div
                key={`cloud-${idx}`}
                className="absolute village-cloud-drift"
                style={{
                  top: `${cloud.top}%`,
                  left: `${-18 + idx * 26}%`,
                  width: `${cloud.size}px`,
                  height: `${Math.round(cloud.size * 0.26)}px`,
                  opacity: cloud.opacity,
                  animationDelay: cloud.delay,
                  animationDuration: cloud.duration
                }}
              >
                <div className="absolute left-0 top-[4px] w-[52%] h-[70%] rounded-full bg-white/90" />
                <div className="absolute left-[30%] top-0 w-[44%] h-[74%] rounded-full bg-white/85" />
                <div className="absolute right-0 top-[6px] w-[40%] h-[68%] rounded-full bg-white/88" />
              </div>
            ))}

            {birdSlots.slice(0, totalBirds).map((bird, idx) => (
              <div
                key={`bird-${idx}`}
                className="absolute village-bird-fly"
                style={{
                  top: `${bird.top}%`,
                  left: '-16%',
                  animationDelay: bird.delay,
                  animationDuration: bird.duration,
                  transform: `scale(${bird.scale})`,
                  zIndex: 35
                }}
              >
                <div className="relative w-5 h-2 opacity-80">
                  <div className="absolute left-0 top-0 w-[9px] h-[2px] border-t border-black/55 -rotate-[18deg]" />
                  <div className="absolute right-0 top-0 w-[9px] h-[2px] border-t border-black/55 rotate-[18deg]" />
                </div>
              </div>
            ))}

            <div
              className="absolute inset-x-0 bottom-[56%] h-[24%] opacity-90"
              style={{
                background: 'linear-gradient(180deg, #8795a6 0%, #6f7f90 100%)',
                clipPath: 'polygon(0% 100%, 6% 64%, 14% 75%, 21% 52%, 30% 70%, 39% 48%, 47% 71%, 55% 44%, 63% 67%, 74% 40%, 83% 72%, 93% 46%, 100% 64%, 100% 100%)'
              }}
            />
            <div
              className="absolute inset-x-0 bottom-[50%] h-[20%] opacity-85"
              style={{
                background: 'linear-gradient(180deg, #758596 0%, #5f7385 100%)',
                clipPath: 'polygon(0% 100%, 8% 62%, 17% 73%, 29% 45%, 37% 66%, 46% 51%, 57% 72%, 68% 43%, 79% 66%, 90% 48%, 100% 68%, 100% 100%)'
              }}
            />
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={`snow-${idx}`}
                className="absolute h-[5%] bg-gradient-to-b from-white/90 to-white/20"
                style={{
                  left: `${5 + idx * 12.4}%`,
                  bottom: `${58 + (idx % 2)}%`,
                  width: `${6 + (idx % 3)}%`,
                  clipPath: 'polygon(10% 100%, 50% 12%, 90% 100%)',
                  opacity: 0.62 - (idx % 3) * 0.08
                }}
              />
            ))}

            <div
              className="absolute inset-x-0 bottom-[44%] h-[12%]"
              style={{
                backgroundImage: 'repeating-linear-gradient(90deg, #2f6638 0px, #2f6638 6px, #2a5b32 6px, #2a5b32 12px)'
              }}
            />
            <div className="absolute inset-x-0 bottom-[45%] h-[9%] bg-gradient-to-t from-[#89a162]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-b from-[#6ea24d] via-[#4f8a3f] to-[#3f7034]" />
            {meadowSlots.map((slot, idx) => (
              <div
                key={`meadow-${idx}`}
                className="absolute bg-[#9bc86d] border border-black/15"
                style={{
                  left: `${slot.left}%`,
                  bottom: `${slot.bottom}%`,
                  width: `${slot.width}%`,
                  height: `${slot.height}%`,
                  opacity: slot.opacity,
                  zIndex: 18 + Math.floor(idx / 6)
                }}
              />
            ))}
            {isTransportUnlocked && (
              <>
                <div className="absolute inset-x-0 bottom-[17%] h-[11%] bg-gradient-to-b from-[#c5a26a] to-[#ab8651] border-y-[2px] border-black/35" />
                <div className="absolute inset-x-0 bottom-[38%] h-[7%] bg-gradient-to-b from-[#b8935b] to-[#9a7745] border-y border-black/30 opacity-90" />
                <div className="absolute inset-x-[4%] bottom-[16.5%] h-[6.1%] border-y border-black/50 bg-gradient-to-b from-[#6b7280] to-[#3f4752]" />
                <div className="absolute inset-x-[8%] bottom-[37.4%] h-[4.6%] border-y border-black/45 bg-gradient-to-b from-[#636b78] to-[#3e4652]" />
                <div className="absolute left-[47.2%] bottom-[16.4%] w-[5.8%] h-[25.8%] border-x border-black/50 bg-gradient-to-r from-[#4b5563] via-[#6b7280] to-[#4b5563]" />
                <div className="absolute inset-x-[7%] bottom-[19.2%] h-[1px] opacity-85" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #f8fafc 0px, #f8fafc 9px, transparent 9px, transparent 18px)' }} />
                <div className="absolute inset-x-[10%] bottom-[39.5%] h-[1px] opacity-80" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #f8fafc 0px, #f8fafc 8px, transparent 8px, transparent 17px)' }} />
                <div className="absolute left-[49.9%] bottom-[17.8%] w-[1px] h-[22.2%] opacity-80" style={{ backgroundImage: 'repeating-linear-gradient(180deg, #f8fafc 0px, #f8fafc 8px, transparent 8px, transparent 16px)' }} />
                {Array.from({ length: totalCrosswalks }).map((_, idx) => (
                  <div
                    key={`crosswalk-${idx}`}
                    className="absolute flex justify-between z-[58]"
                    style={{ left: idx === 0 ? '44.1%' : '46.4%', bottom: idx === 0 ? '20.1%' : '39.1%', width: idx === 0 ? '12%' : '7.8%', height: idx === 0 ? '2.7%' : '4%' }}
                  >
                    {Array.from({ length: 5 }).map((__, stripeIdx) => (
                      <div key={`crosswalk-${idx}-${stripeIdx}`} className="w-[12%] h-full bg-white/70 border border-black/20" />
                    ))}
                  </div>
                ))}
                <div className="absolute left-[44.1%] bottom-[30.8%] w-[12.6%] h-[6.9%] rounded-[10px] border border-black/45 bg-gradient-to-b from-[#a1a1aa] to-[#71717a] z-[54]">
                  <div className="absolute left-[12%] top-[18%] right-[12%] bottom-[18%] rounded-[8px] border border-white/25 bg-[#3f4a57]" />
                  <div
                    className={`absolute left-[47%] top-[34%] w-[6%] h-[32%] bg-[#fde68a] ${isEveningToMidnight ? 'village-signal-blink' : ''}`}
                    style={{ opacity: lightDisplayGate }}
                  />
                </div>
              </>
            )}
            {hasNightGlow && <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/12 via-transparent to-[#0f172a]/10 pointer-events-none" />}
            {isTransportUnlocked && roadStoneSlots.slice(0, totalRoadStones).map((stone, idx) => (
              <div
                key={`road-stone-${idx}`}
                className="absolute bg-black/35 border border-white/10"
                style={{
                  left: `${stone.left}%`,
                  bottom: `${stone.bottom}%`,
                  width: `${stone.width}px`,
                  height: '2px',
                  opacity: stone.opacity,
                  zIndex: 48
                }}
              />
            ))}
            {fenceSlots.slice(0, totalFences).map((fence, idx) => (
              <div key={`fence-${idx}`} className="absolute" style={{ left: `${fence.left}%`, bottom: `${fence.bottom}%`, zIndex: 56 }}>
                <div className="relative w-[8px] h-[8px]">
                  <div className="absolute left-[1px] top-[1px] w-[2px] h-[7px] bg-[#7c4b22] border border-black/35" />
                  <div className="absolute right-[1px] top-[1px] w-[2px] h-[7px] bg-[#7c4b22] border border-black/35" />
                  <div className="absolute left-[1px] top-[2px] w-[6px] h-[1px] bg-[#b98b5f]" />
                  <div className="absolute left-[1px] top-[5px] w-[6px] h-[1px] bg-[#b98b5f]" />
                </div>
              </div>
            ))}

            <div
              className="absolute left-[14%] bottom-0 w-[11%] h-[62%] border-x border-[#93c5fd]/40"
              style={{
                background: 'linear-gradient(180deg, #70b7ff 0%, #3f86d6 55%, #2e6db4 100%)',
                clipPath: 'polygon(19% 0%, 84% 0%, 100% 11%, 95% 28%, 78% 46%, 90% 67%, 70% 100%, 22% 100%, 0% 82%, 6% 64%, 0% 42%, 9% 20%)'
              }}
            />
            <div
              className="absolute left-[12.6%] bottom-[20%] w-[14.8%] h-[3.2%] border-y border-black/35"
              style={{
                background: 'linear-gradient(90deg, #5ca3ef 0%, #73b6ff 100%)',
                clipPath: 'polygon(0% 70%, 12% 25%, 78% 30%, 100% 70%, 86% 100%, 10% 100%)'
              }}
            />

            {Array.from({ length: totalWaterSparkles }).map((_, idx) => (
              <div
                key={`water-sparkle-${idx}`}
                className="absolute village-water-shimmer"
                style={{
                  left: `${13.8 + ((idx * 11) % 12)}%`,
                  bottom: `${5 + ((idx * 13) % 56)}%`,
                  width: `${2 + (idx % 2)}px`,
                  height: '2px',
                  backgroundColor: '#dbeafe',
                  opacity: 0.85,
                  animationDelay: `${idx * 0.16}s`
                }}
              />
            ))}
            {reedSlots.slice(0, totalCanalReeds).map((reed, idx) => (
              <div
                key={`reed-${idx}`}
                className="absolute village-reed-sway"
                style={{
                  left: `${reed.left}%`,
                  bottom: `${reed.bottom}%`,
                  animationDelay: reed.delay,
                  zIndex: 62
                }}
              >
                <div className="relative w-[2px]" style={{ height: `${reed.height}px` }}>
                  <div className="absolute inset-0 bg-[#2d6a3a] border border-black/20" />
                </div>
              </div>
            ))}

            {fieldSlots.slice(0, totalFields).map((slot, idx) => (
              <div
                key={`field-${idx}`}
                className="absolute border border-black/40"
                style={{
                  left: `${slot.left}%`,
                  bottom: `${slot.bottom}%`,
                  width: `${slot.width}%`,
                  height: `${slot.height}%`,
                  backgroundColor: slot.color
                }}
              >
                <div
                  className="absolute inset-[1px] opacity-45"
                  style={{ backgroundImage: 'repeating-linear-gradient(90deg, #d7e1a4 0px, #d7e1a4 2px, transparent 2px, transparent 4px)' }}
                />
              </div>
            ))}

            {flowerSlots.slice(0, totalFlowerBeds).map((flower, idx) => (
              <div
                key={`flower-${idx}`}
                className="absolute"
                style={{ left: `${flower.left}%`, bottom: `${flower.bottom}%`, zIndex: 59 }}
              >
                <div className="relative" style={{ width: `${flower.size + 1}px`, height: `${flower.size + 2}px` }}>
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[1px] h-[2px] bg-[#35663a]" />
                  <div
                    className="absolute left-0 top-0 border border-black/25"
                    style={{ width: `${flower.size + 1}px`, height: `${flower.size}px`, backgroundColor: flower.color }}
                  />
                </div>
              </div>
            ))}

            {treeSlots.slice(0, totalTrees).map((slot, idx) => (
              <div
                key={`tree-${idx}`}
                className="absolute"
                style={{ left: `${slot.left}%`, bottom: `${slot.bottom}%`, transform: `scale(${slot.scale})`, transformOrigin: 'bottom center' }}
              >
                <div className="relative w-[10px] h-[14px]">
                  <div className="absolute left-[3px] bottom-0 w-[3px] h-[5px] bg-[#6b3d18]" />
                  <div className="absolute left-0 bottom-[3px] w-[10px] h-[8px] bg-[#2e6a32] border border-black/30" />
                  <div className="absolute left-[1px] bottom-[7px] w-[8px] h-[6px] bg-[#3f8244] border border-black/25" />
                  <div className="absolute left-[3px] bottom-[10px] w-[4px] h-[3px] bg-[#79b26a]" />
                </div>
              </div>
            ))}

            {utilityPoleSlots.slice(0, totalUtilityPoles).map((pole, idx) => (
              <div key={`utility-${idx}`} className="absolute z-[92]" style={{ left: `${pole.left}%`, bottom: `${pole.bottom}%` }}>
                <div className="relative w-[2px] h-[16px] bg-[#1f2937]">
                  <div className="absolute left-[-4px] top-[2px] w-[10px] h-[1px] bg-[#94a3b8]" />
                  <div className="absolute left-[-3px] top-[5px] w-[8px] h-[1px] bg-[#64748b]" />
                </div>
              </div>
            ))}

            {midriseSlots.slice(0, totalMidrise).map((slot, idx) => (
              <div
                key={`midrise-${idx}`}
                className="absolute z-[82]"
                style={{
                  left: `${slot.left}%`,
                  bottom: `${slot.bottom}%`,
                  width: `${slot.width}px`,
                  height: `${slot.height}px`,
                  transform: `translateX(-50%)`
                }}
              >
                <div className="relative w-full h-full border-[2px] border-black" style={{ backgroundColor: slot.wall }}>
                  <div className="absolute inset-y-0 right-0 w-[16%] bg-black/12" />
                  <div className="absolute -top-[6px] left-[-2px] right-[-2px] h-[6px] border-[2px] border-black border-b-0" style={{ backgroundColor: slot.roof }} />
                  <div className="absolute inset-[2px] grid grid-cols-3 gap-[1px] opacity-95">
                    {Array.from({ length: 15 }).map((_, wIdx) => (
                      <div key={`mid-window-${idx}-${wIdx}`} className={`h-[3px] border border-black/25 ${(wIdx + idx) % 4 === 0 ? 'bg-[#93c5fd]' : 'bg-[#fef3c7]'}`} />
                    ))}
                  </div>
                  <div className="absolute left-[39%] bottom-0 w-[22%] h-[17%] bg-[#7c4b22] border border-black/35 border-b-0" />
                  <div className="absolute left-[24%] bottom-[-2px] right-[24%] h-[2px] bg-black/20" />
                </div>
              </div>
            ))}

            {highriseSlots.slice(0, totalHighrise).map((slot, idx) => (
              <div
                key={`highrise-${idx}`}
                className="absolute z-[88]"
                style={{
                  left: `${slot.left}%`,
                  bottom: `${slot.bottom}%`,
                  width: `${slot.width}px`,
                  height: `${slot.height}px`,
                  transform: 'translateX(-50%)'
                }}
              >
                <div className="relative w-full h-full border-[2px] border-black" style={{ backgroundColor: slot.wall }}>
                  <div className="absolute -top-[5px] left-[-2px] right-[-2px] h-[5px] border-[2px] border-black border-b-0" style={{ backgroundColor: slot.roof }} />
                  <div className="absolute inset-y-0 right-0 w-[16%] bg-black/14" />
                  <div className="absolute left-[2px] right-[2px] top-[2px] bottom-[2px] bg-[repeating-linear-gradient(180deg,#93c5fd_0px,#93c5fd_2px,transparent_2px,transparent_5px)] opacity-80" />
                  <div className="absolute left-[28%] top-[-11px] w-[2px] h-[8px] bg-[#cbd5e1] border border-black/35" />
                  <div className="absolute left-[33%] top-[-14px] w-[2px] h-[11px] bg-[#cbd5e1] border border-black/35" />
                  <div className="absolute left-[38%] top-[-9px] w-[2px] h-[6px] bg-[#cbd5e1] border border-black/35" />
                </div>
              </div>
            ))}

            {constructionSlots.slice(0, constructionSiteCount).map((site, idx) => (
              <div
                key={`construction-${idx}`}
                className="absolute z-[86]"
                style={{ left: `${site.left}%`, bottom: `${site.bottom}%`, width: `${site.width}%`, height: `${site.height}%` }}
              >
                <div className="absolute inset-0 border border-black/40 bg-[repeating-linear-gradient(135deg,#fbbf24_0px,#fbbf24_4px,#1f2937_4px,#1f2937_8px)] opacity-80" />
                <div className="absolute left-[8%] bottom-[15%] w-[3%] h-[72%] bg-[#334155]" />
                <div className="absolute left-[8%] top-[18%] w-[56%] h-[2px] bg-[#334155] village-crane-swing" />
                <div className="absolute left-[60%] top-[18%] w-[1px] h-[24%] bg-[#64748b]" />
                <div className="absolute left-[59.4%] top-[40%] w-[2%] h-[5%] bg-[#facc15] border border-black/30" />
              </div>
            ))}

            {hasTransitHub && (
              <div className="absolute left-[58.5%] bottom-[18.6%] w-[18%] h-[10.5%] z-[96]">
                <div className="absolute inset-0 border-[2px] border-black bg-[#dbe6f3]">
                  <div className="absolute inset-x-[7%] top-[18%] h-[2px] bg-[#475569]" />
                  <div className="absolute inset-x-[10%] bottom-[18%] h-[18%] bg-[#94a3b8] border border-black/30" />
                  <div className="absolute left-[12%] top-[35%] w-[10%] h-[25%] bg-[#93c5fd]" />
                  <div className="absolute left-[28%] top-[35%] w-[10%] h-[25%] bg-[#93c5fd]" />
                  <div className="absolute left-[44%] top-[35%] w-[10%] h-[25%] bg-[#93c5fd]" />
                  <div className="absolute left-[60%] top-[35%] w-[10%] h-[25%] bg-[#93c5fd]" />
                  <div className="absolute left-[76%] top-[35%] w-[10%] h-[25%] bg-[#93c5fd]" />
                </div>
                <div className="absolute inset-x-[5%] -bottom-[16%] h-[14%] border border-black/40 bg-[#6b7280]" />
              </div>
            )}

            {hasRiverwalk && (
              <div className="absolute left-[24.7%] bottom-[5.2%] w-[3.3%] h-[56%] z-[74]">
                <div className="absolute inset-0 bg-[#cbd5e1]/40 border-x border-white/25" />
                {Array.from({ length: 9 }).map((_, idx) => (
                  <div key={`riverwalk-rail-${idx}`} className="absolute left-[15%] right-[15%] h-[1px] bg-white/50" style={{ bottom: `${8 + idx * 10}%` }} />
                ))}
              </div>
            )}

            {plazaTreeSlots.slice(0, totalPlazaTrees).map((tree, idx) => (
              <div key={`plaza-tree-${idx}`} className="absolute z-[84]" style={{ left: `${tree.left}%`, bottom: `${tree.bottom}%` }}>
                <div className="relative w-[9px] h-[12px]">
                  <div className="absolute left-[3px] bottom-0 w-[3px] h-[4px] bg-[#6b3d18]" />
                  <div className="absolute left-0 bottom-[3px] w-[9px] h-[6px] bg-[#2f7d3b] border border-black/25" />
                  <div className="absolute left-[2px] bottom-[8px] w-[5px] h-[3px] bg-[#6bb56f]" />
                </div>
              </div>
            ))}

            {villageStatues.map((statue, idx) => (
              <div
                key={`statue-${statue.userName}-${idx}`}
                className="absolute z-[106]"
                style={{
                  left: `${statue.left}%`,
                  bottom: `${statue.bottom}%`,
                  transform: 'translateX(-50%)',
                }}
                title={`${statue.userName}の銅像 / 利益 ${formatG(statue.profit)}`}
              >
                <div className="absolute left-1/2 -translate-x-1/2 bottom-[-2px] w-[34px] h-[4px] bg-black/35" />
                <div className="relative w-[30px] h-[34px]">
                  <div
                    className="absolute inset-x-0 bottom-0 h-[10px] border-[2px] border-black"
                    style={{ background: idx % 2 === 0 ? 'linear-gradient(180deg, #b49772 0%, #7b6248 100%)' : 'linear-gradient(180deg, #a98a64 0%, #6c5640 100%)' }}
                  />
                  <div className="absolute inset-x-[3px] bottom-[9px] h-[2px] bg-white/30" />
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-[11px] w-[20px] h-[20px] border border-black/55 bg-[#8b7355]/45 flex items-end justify-center overflow-hidden">
                    <div style={{ filter: 'sepia(1) saturate(2.2) hue-rotate(338deg) brightness(0.72) contrast(1.08)' }}>
                      <PixelCharacter type={statue.charInfo.charType} size={18} />
                    </div>
                  </div>
                  <div className="absolute inset-x-[2px] bottom-[1px] text-[7px] leading-none text-center text-[#fef3c7] truncate">
                    {statue.userName}
                  </div>
                </div>
              </div>
            ))}

            {hasCastle && (
              <div className="absolute right-[6%] bottom-[43%] w-[16%] h-[22%]">
                <div className="absolute inset-0 border-[2px] border-black bg-[#dae5f3]">
                  <div className="absolute inset-y-0 right-0 w-[18%] bg-black/10" />
                  <div className="absolute inset-x-[8%] top-[40%] h-[2px] bg-black/15" />
                </div>
                <div className="absolute left-[8%] top-[-16%] w-[20%] h-[28%] border-[2px] border-black bg-[#cbd8e8]" />
                <div className="absolute right-[8%] top-[-16%] w-[20%] h-[28%] border-[2px] border-black bg-[#cbd8e8]" />
                <div className="absolute left-[10%] top-[-21%] w-[16%] h-[8%] bg-[#7f1d1d] border border-black" />
                <div className="absolute right-[10%] top-[-21%] w-[16%] h-[8%] bg-[#7f1d1d] border border-black" />
                <div className="absolute left-[17%] top-[-27%] w-[2px] h-[10%] bg-[#dbeafe] border border-black/35" />
                <div className="absolute right-[17%] top-[-27%] w-[2px] h-[10%] bg-[#dbeafe] border border-black/35" />
                <div className="absolute left-[19%] top-[-24%] w-[8%] h-[5%] bg-[#fde68a] border border-black/35 village-banner-wave" />
                <div className="absolute right-[19%] top-[-24%] w-[8%] h-[5%] bg-[#fde68a] border border-black/35 village-banner-wave" style={{ animationDelay: '0.3s' }} />
                <div className="absolute left-[42%] top-[30%] w-[16%] h-[30%] bg-[#7c4b22] border border-black">
                  <div className="absolute left-[35%] top-[42%] w-[2px] h-[2px] rounded-full bg-yellow-100" />
                </div>
                <div className={`absolute left-[20%] top-[18%] w-[9%] h-[9%] ${isEveningToMidnight ? 'bg-yellow-200 village-window' : 'bg-[#93c5fd]'}`} />
                <div className={`absolute right-[20%] top-[18%] w-[9%] h-[9%] ${isEveningToMidnight ? 'bg-yellow-200 village-window' : 'bg-[#93c5fd]'}`} />
                <div className={`absolute left-[46%] top-[10%] w-[8%] h-[8%] ${isEveningToMidnight ? 'bg-yellow-100 village-window' : 'bg-[#bfdbfe]'}`} />
              </div>
            )}

            {houseSlots.slice(0, totalHouses).map((slot, idx) => {
              const wallPalette = ['#f8fafc', '#fef3c7', '#e2e8f0', '#fee2e2'];
              const roofPalette = ['#b91c1c', '#92400e', '#334155', '#0f766e'];
              const depthScale = 0.76 + slot.row * 0.11;
              const variant = idx % 4;
              const hasChimney = idx < totalSmokeStacks && idx % 2 === 0;
              const hasFlowerBox = idx % 3 === 0;
              return (
                <div
                  key={`house-${idx}`}
                  className="absolute"
                  style={{
                    left: `${slot.left}%`,
                    bottom: `${slot.bottom}%`,
                    transform: `translateX(-50%) scale(${depthScale})`,
                    transformOrigin: 'bottom center',
                    zIndex: 30 + slot.row
                  }}
                >
                  <div className="absolute left-[2px] -bottom-[2px] w-[26px] h-[3px] bg-black/35" />
                  <div className="relative w-[26px] h-[18px] border-[2px] border-black" style={{ backgroundColor: wallPalette[variant] }}>
                    <div className="absolute inset-y-0 right-0 w-[5px] bg-black/10" />
                    <div className="absolute -top-[6px] left-[-2px] w-[30px] h-[6px] border-[2px] border-black border-b-0" style={{ backgroundColor: roofPalette[variant] }}>
                      <div className="absolute inset-x-[2px] top-[1px] h-[1px] bg-white/35" />
                      <div className="absolute inset-x-[2px] top-[3px] h-[1px] bg-black/20" />
                    </div>
                    <div className="absolute left-[2px] right-[2px] top-[10px] h-[1px] bg-black/12" />
                    <div
                      className={`absolute left-[3px] top-[4px] w-[4px] h-[4px] ${isEveningToMidnight ? 'bg-yellow-200 village-window' : 'bg-[#93c5fd]'}`}
                      style={{ animationDelay: `${(idx % 5) * 0.18}s` }}
                    />
                    <div
                      className={`absolute right-[3px] top-[4px] w-[4px] h-[4px] ${isEveningToMidnight ? 'bg-yellow-200 village-window' : 'bg-[#93c5fd]'}`}
                      style={{ animationDelay: `${(idx % 7) * 0.16}s` }}
                    />
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[5px] h-[7px] bg-[#7c4b22] border border-black/30 border-b-0">
                      <div className="absolute right-[1px] top-[3px] w-[1px] h-[1px] rounded-full bg-yellow-200/80" />
                    </div>
                    <div className="absolute left-[6px] bottom-[1px] w-[14px] h-[1px] bg-black/20" />
                    {hasFlowerBox && (
                      <div className="absolute left-[3px] bottom-[-2px] w-[8px] h-[2px] bg-[#7c4b22] border border-black/30">
                        <div className="absolute left-[1px] -top-[1px] w-[1px] h-[1px] bg-[#fda4af]" />
                        <div className="absolute left-[3px] -top-[1px] w-[1px] h-[1px] bg-[#fde68a]" />
                        <div className="absolute left-[5px] -top-[1px] w-[1px] h-[1px] bg-[#93c5fd]" />
                      </div>
                    )}
                    {idx < totalRoofFlags && (
                      <div className="absolute left-[4px] -top-[13px] w-[1px] h-[7px] bg-[#e2e8f0] border border-black/30">
                        <div className="absolute left-[1px] top-[1px] w-[5px] h-[3px] bg-[#fde68a] border border-black/35 village-banner-wave" style={{ animationDelay: `${idx * 0.1}s` }} />
                      </div>
                    )}
                    {hasChimney && (
                      <>
                        <div className="absolute right-[2px] -top-[11px] w-[4px] h-[7px] bg-[#9a6240] border border-black/35" />
                        <div className="absolute right-[2px] -top-[14px] w-[4px] h-[4px] rounded-full bg-white/65 village-smoke-rise" style={{ animationDelay: `${idx * 0.2}s` }} />
                        <div className="absolute right-[1px] -top-[18px] w-[3px] h-[3px] rounded-full bg-white/55 village-smoke-rise" style={{ animationDelay: `${idx * 0.2 + 0.8}s` }} />
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            {facilitySlots.slice(0, totalFacilities).map((slot, idx) => (
              <div
                key={`facility-${idx}`}
                className="absolute"
                style={{
                  left: `${slot.left}%`,
                  bottom: `${slot.bottom}%`,
                  transform: `translateX(-50%) scale(${0.86 + Math.floor(idx / 7) * 0.12})`,
                  transformOrigin: 'bottom center',
                  zIndex: 38 + Math.floor(idx / 7)
                }}
              >
                <div className="absolute left-[3px] -bottom-[2px] w-[34px] h-[3px] bg-black/35" />
                <div className="relative w-[34px] h-[22px] border-[2px] border-black bg-[#dde9f8]">
                  <div className="absolute inset-y-0 right-0 w-[6px] bg-black/10" />
                  <div className="absolute -top-[7px] left-[-2px] w-[38px] h-[7px] bg-[#8b1e1e] border-[2px] border-black border-b-0">
                    <div className="absolute inset-x-[2px] top-[1px] h-[1px] bg-white/35" />
                  </div>
                  <div className="absolute left-[12px] top-[6px] w-[10px] h-[10px] bg-[#1f8f52] border border-black">
                    <div className="absolute left-1/2 -translate-x-1/2 top-[1px] w-[2px] h-[8px] bg-white" />
                    <div className="absolute top-1/2 -translate-y-1/2 left-[1px] w-[8px] h-[2px] bg-white" />
                  </div>
                  <div className="absolute left-[3px] top-[8px] w-[6px] h-[8px] bg-[#7c4b22] border border-black/40 border-b-0" />
                  <div className="absolute right-[3px] top-[8px] w-[6px] h-[8px] bg-[#7c4b22] border border-black/40 border-b-0" />
                  <div className="absolute left-[4px] top-[4px] w-[4px] h-[2px] bg-[#0f172a]/25" />
                  <div className="absolute right-[4px] top-[4px] w-[4px] h-[2px] bg-[#0f172a]/25" />
                  <div className={`absolute left-[4px] bottom-[2px] w-[5px] h-[5px] ${isEveningToMidnight ? 'bg-yellow-200 village-window' : 'bg-[#93c5fd]'}`} />
                  <div className={`absolute right-[4px] bottom-[2px] w-[5px] h-[5px] ${isEveningToMidnight ? 'bg-yellow-200 village-window' : 'bg-[#93c5fd]'}`} />
                  {idx < totalBanners && (
                    <div className="absolute left-[15px] -top-[13px] w-[1px] h-[8px] bg-[#e2e8f0] border border-black/30">
                      <div className="absolute left-[1px] top-[1px] w-[6px] h-[3px] bg-[#fde68a] border border-black/35 village-banner-wave" style={{ animationDelay: `${idx * 0.2}s` }} />
                    </div>
                  )}
                </div>
              </div>
            ))}

            {hasMarket && (
              <>
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div
                    key={`market-${idx}`}
                    className="absolute"
                    style={{
                      left: `${41 + idx * 8.4}%`,
                      bottom: '24.8%',
                      zIndex: 95 + idx
                    }}
                  >
                    <div className="relative w-[15px] h-[10px]">
                      <div className="absolute inset-x-0 top-0 h-[4px] border border-black" style={{ backgroundColor: idx % 2 === 0 ? '#fb923c' : '#60a5fa' }} />
                      <div className="absolute left-[1px] right-[1px] top-[4px] h-[6px] bg-[#9a622f] border border-black/40" />
                      <div className="absolute left-[2px] top-[6px] w-[2px] h-[2px] bg-[#fde68a]" />
                      <div className="absolute left-[6px] top-[6px] w-[2px] h-[2px] bg-[#86efac]" />
                      <div className="absolute left-[10px] top-[6px] w-[2px] h-[2px] bg-[#fda4af]" />
                    </div>
                  </div>
                ))}
              </>
            )}

            {towerSlots.slice(0, totalTowers).map((slot, idx) => (
              <div
                key={`tower-${idx}`}
                className="absolute"
                style={{ left: `${slot.left}%`, bottom: `${slot.bottom}%`, zIndex: 70 + idx }}
              >
                <div className="relative w-[16px] h-[46px] border-[2px] border-black bg-[#d9e4f2]">
                  <div className="absolute inset-y-0 right-0 w-[4px] bg-black/10" />
                  <div className="absolute -top-[6px] left-[-2px] w-[20px] h-[6px] bg-[#32435d] border-[2px] border-black border-b-0" />
                  <div className="absolute left-[-2px] top-[-10px] w-[4px] h-[4px] bg-[#d9e4f2] border-[2px] border-black border-b-0" />
                  <div className="absolute left-[4px] top-[-10px] w-[4px] h-[4px] bg-[#d9e4f2] border-[2px] border-black border-b-0" />
                  <div className="absolute left-[10px] top-[-10px] w-[4px] h-[4px] bg-[#d9e4f2] border-[2px] border-black border-b-0" />
                  <div className={`absolute left-[5px] top-[5px] w-[4px] h-[4px] ${isEveningToMidnight ? 'bg-yellow-200 village-window' : 'bg-[#93c5fd]'}`} />
                  <div className={`absolute left-[5px] top-[15px] w-[4px] h-[4px] ${isEveningToMidnight ? 'bg-yellow-200 village-window' : 'bg-[#93c5fd]'}`} />
                  <div className={`absolute left-[5px] top-[25px] w-[4px] h-[4px] ${isEveningToMidnight ? 'bg-yellow-200 village-window' : 'bg-[#93c5fd]'}`} />
                  {idx < totalBanners && (
                    <div className="absolute left-[7px] top-[-18px] w-[1px] h-[8px] bg-[#dbeafe] border border-black/30">
                      <div className="absolute left-[1px] top-[1px] w-[7px] h-[3px] bg-[#f87171] border border-black/35 village-banner-wave" style={{ animationDelay: `${idx * 0.15}s` }} />
                    </div>
                  )}
                  {idx < totalWindmills && (
                    <div className="absolute left-1/2 top-[40%] w-[2px] h-[2px] village-windmill-spin">
                      <div className="absolute left-[-10px] top-[-1px] w-[20px] h-[2px] bg-[#f8fafc] border border-black/40" />
                      <div className="absolute left-[-1px] top-[-10px] w-[2px] h-[20px] bg-[#f8fafc] border border-black/40" />
                    </div>
                  )}
                </div>
              </div>
            ))}

            {hasBridgeGuards && (
              <>
                <div className="absolute left-[20%] bottom-[20.8%] z-[118]">
                  <div className="relative w-3 h-5">
                    <div className="absolute top-0 left-[2px] w-[8px] h-[4px] bg-[#f6c7a6] border border-black/40" />
                    <div className="absolute top-[3px] left-0 w-[12px] h-[7px] bg-[#312e81] border border-black/40" />
                    <div className="absolute bottom-0 left-[1px] w-[3px] h-[5px] bg-black" />
                    <div className="absolute bottom-0 right-[1px] w-[3px] h-[5px] bg-black" />
                    <div className="absolute right-[-1px] top-[4px] w-[1px] h-[7px] bg-[#cbd5e1]" />
                  </div>
                </div>
                <div className="absolute left-[24%] bottom-[20.8%] z-[118]">
                  <div className="relative w-3 h-5">
                    <div className="absolute top-0 left-[2px] w-[8px] h-[4px] bg-[#f6c7a6] border border-black/40" />
                    <div className="absolute top-[3px] left-0 w-[12px] h-[7px] bg-[#1f2937] border border-black/40" />
                    <div className="absolute bottom-0 left-[1px] w-[3px] h-[5px] bg-black" />
                    <div className="absolute bottom-0 right-[1px] w-[3px] h-[5px] bg-black" />
                    <div className="absolute right-[-1px] top-[4px] w-[1px] h-[7px] bg-[#cbd5e1]" />
                  </div>
                </div>
              </>
            )}

            {Array.from({ length: totalLamps }).map((_, idx) => {
              const isUpperLane = idx % 2 === 1;
              const laneIndex = Math.floor(idx / 2);
              const left = lampLaneCount === 1 ? 50 : 8 + (laneIndex * 82) / (lampLaneCount - 1);
              const bottom = isUpperLane ? 38.4 : 17.2;
              return (
                <div key={`lamp-${idx}`} className="absolute" style={{ left: `${left}%`, bottom: `${bottom}%`, zIndex: 100 }}>
                  <div className="relative w-[2px] h-[11px] bg-[#1f2937]">
                    <div className={`absolute left-[-2px] top-[-4px] w-[6px] h-[4px] border border-black/40 ${isEveningToMidnight ? 'bg-[#fde68a] village-window' : 'bg-[#94a3b8]'}`} />
                    {hasNightGlow && <div className="absolute -left-[6px] -top-[8px] w-[14px] h-[14px] rounded-full bg-yellow-100/30 blur-[2px]" />}
                  </div>
                </div>
              );
            })}

            {isTransportUnlocked && carTrafficSlots.slice(0, totalCars).map((car, idx) => (
              <div
                key={`car-${idx}`}
                className={`absolute ${car.lane === 'lower' ? 'village-car-run' : 'village-car-run-rev'}`}
                style={{
                  bottom: car.lane === 'lower' ? `${18 + (idx % 2) * 0.3}%` : `${39.1 + (idx % 2) * 0.25}%`,
                  animationDelay: car.delay,
                  animationDuration: car.duration,
                  zIndex: 132
                }}
              >
                <div className="relative w-[22px] h-[12px]">
                  <div className="absolute left-[2px] right-[2px] bottom-0 h-[2px] rounded-full bg-black/35" />
                  <div
                    className="absolute left-[1px] right-[1px] top-[2px] h-[7px] border border-black/65 rounded-[2px]"
                    style={{ background: `linear-gradient(180deg, rgba(255,255,255,0.25) 0%, ${car.color} 42%, rgba(15,23,42,0.32) 100%)` }}
                  />
                  <div className="absolute left-[4px] right-[5px] top-0 h-[4px] rounded-[2px] border border-black/40 bg-gradient-to-b from-[#eef6ff] to-[#c4d9ef]" />
                  <div className="absolute left-[8px] top-[1px] w-[1px] h-[2px] bg-black/25" />
                  <div className="absolute left-[12px] top-[1px] w-[1px] h-[2px] bg-black/25" />
                  {isEveningToMidnight && (
                    <>
                      <div className="absolute left-[2px] top-[4px] w-[2px] h-[2px] bg-[#fde68a]" />
                      <div className="absolute right-[2px] top-[4px] w-[2px] h-[2px] bg-[#fde68a]" />
                      <div className="absolute left-[2px] bottom-[2px] w-[2px] h-[1px] bg-red-300/85 village-signal-blink" />
                      <div className="absolute right-[2px] bottom-[2px] w-[2px] h-[1px] bg-red-300/85 village-signal-blink" />
                    </>
                  )}
                  <div className="absolute left-[2px] -bottom-[2px] w-[5px] h-[3px] rounded-full border border-black/60 bg-[#111827]" />
                  <div className="absolute right-[2px] -bottom-[2px] w-[5px] h-[3px] rounded-full border border-black/60 bg-[#111827]" />
                </div>
              </div>
            ))}

            {isTransportUnlocked && serviceVehicleSlots.slice(0, totalServiceVehicles).map((vehicle, idx) => (
              <div
                key={`service-${idx}`}
                className="absolute village-service-run"
                style={{ bottom: `${37.9 + (idx % 2) * 0.35}%`, animationDelay: vehicle.delay, animationDuration: vehicle.duration, zIndex: 134 }}
              >
                <div className="relative w-[26px] h-[13px]">
                  <div className="absolute left-[2px] right-[2px] bottom-0 h-[2px] rounded-full bg-black/35" />
                  <div
                    className="absolute left-[1px] right-[1px] top-[3px] h-[8px] border border-black/65 rounded-[2px]"
                    style={{ background: `linear-gradient(180deg, rgba(255,255,255,0.2) 0%, ${vehicle.color} 42%, rgba(15,23,42,0.34) 100%)` }}
                  />
                  <div className="absolute left-[4px] top-[1px] w-[14px] h-[4px] rounded-[2px] border border-black/40 bg-gradient-to-b from-[#ecf5ff] to-[#cddff0]" />
                  {isEveningToMidnight && (
                    <>
                      <div className="absolute left-[3px] right-[3px] top-[6px] h-[1px] bg-[#fef3c7]/85" />
                      <div className="absolute left-[3px] right-[3px] top-[8px] h-[1px] bg-[#ef4444]/55" />
                      <div className="absolute left-[10px] -top-[1px] w-[8px] h-[2px] rounded-[1px] bg-[#e5e7eb] border border-black/40 village-signal-blink" />
                      <div className="absolute left-[2px] top-[5px] w-[2px] h-[2px] bg-[#fde68a]" />
                      <div className="absolute right-[2px] top-[5px] w-[2px] h-[2px] bg-[#fde68a]" />
                      <div className="absolute left-[2px] bottom-[2px] w-[2px] h-[1px] bg-red-300/85 village-signal-blink" />
                      <div className="absolute right-[2px] bottom-[2px] w-[2px] h-[1px] bg-red-300/85 village-signal-blink" />
                    </>
                  )}
                  <div className="absolute left-[3px] -bottom-[2px] w-[5px] h-[3px] rounded-full border border-black/60 bg-[#111827]" />
                  <div className="absolute right-[3px] -bottom-[2px] w-[5px] h-[3px] rounded-full border border-black/60 bg-[#111827]" />
                </div>
              </div>
            ))}

            {Array.from({ length: totalWalkers }).map((_, idx) => (
              <div
                key={`walker-${idx}`}
                className="absolute village-walker-run"
                style={{ bottom: `${20 + (idx % 3) * 1.3}%`, animationDelay: `${idx * 1.1}s`, animationDuration: `${10 + idx * 1.2}s`, zIndex: 120 }}
              >
                <div className="relative w-3 h-5">
                  <div className="absolute top-0 left-[2px] w-[8px] h-[4px] bg-[#f6c7a6] border border-black" />
                  <div
                    className="absolute top-[3px] left-0 w-[12px] h-[7px] border border-black"
                    style={{ backgroundColor: ['#1d4ed8', '#166534', '#7c3aed', '#9a3412'][idx % 4] }}
                  />
                  <div className="absolute top-[4px] left-[-1px] w-[1px] h-[4px] bg-[#f6c7a6]" />
                  <div className="absolute top-[4px] right-[-1px] w-[1px] h-[4px] bg-[#f6c7a6]" />
                  <div className="absolute bottom-0 left-[1px] w-[3px] h-[5px] bg-black" />
                  <div className="absolute bottom-0 right-[1px] w-[3px] h-[5px] bg-black" />
                </div>
              </div>
            ))}

            {isTransportUnlocked && Array.from({ length: totalBoats }).map((_, idx) => (
              <div
                key={`boat-${idx}`}
                className="absolute village-boat-run"
                style={{ bottom: `${8 + (idx % 2) * 6}%`, animationDelay: `${idx * 2.4}s`, animationDuration: `${15 + idx * 2}s`, zIndex: 112 }}
              >
                <div className="relative w-[28px] h-[12px]">
                  <div className="absolute left-[-3px] bottom-[1px] w-[32px] h-[1px] bg-white/45 village-water-shimmer" />
                  <div className="absolute left-[-1px] bottom-0 w-[30px] h-[1px] bg-[#1e3a5f]/40" />
                  <div className="absolute left-[1px] bottom-[2px] w-[24px] h-[4px] rounded-[3px] border border-black/55 bg-gradient-to-b from-[#8b5e34] to-[#5b3a1e]" />
                  <div className="absolute left-[3px] bottom-[5px] w-[14px] h-[3px] border border-black/45 bg-gradient-to-b from-[#c6d7e8] to-[#8fb0cb]" />
                  <div className="absolute left-[9px] bottom-[6px] w-[1px] h-[5px] bg-[#f8fafc] border border-black/30" />
                  <div className="absolute left-[10px] bottom-[9px] w-[4px] h-[2px] border border-black/35 bg-[#dbeafe]" />
                  {isEveningToMidnight && (
                    <>
                      <div className="absolute left-[4px] bottom-[3px] w-[2px] h-[1px] bg-[#fde68a]/85" />
                      <div className="absolute left-[22px] bottom-[3px] w-[2px] h-[1px] bg-red-300/70 village-signal-blink" />
                    </>
                  )}
                </div>
              </div>
            ))}

            {isTransportUnlocked && hasAirship && (
              <div className="absolute village-airship-run z-[140]">
                <div className="absolute left-[8px] top-[10px] w-[46px] h-[4px] bg-black/25 blur-[1px]" />
                <div className="relative w-[60px] h-[26px] border-[2px] border-black rounded-[12px] bg-gradient-to-b from-[#f8fafc] via-[#d6deea] to-[#9aa8bb]">
                  <div className="absolute left-[4px] right-[4px] top-[2px] h-[2px] bg-white/55 rounded-full" />
                  <div className="absolute left-[8px] top-[6px] w-[8px] h-[3px] bg-[#e2e8f0] border border-black/25" />
                  <div className="absolute left-[18px] top-[6px] w-[8px] h-[3px] bg-[#e2e8f0] border border-black/25" />
                  <div className="absolute left-[28px] top-[6px] w-[8px] h-[3px] bg-[#e2e8f0] border border-black/25" />
                  <div className="absolute left-[38px] top-[6px] w-[8px] h-[3px] bg-[#e2e8f0] border border-black/25" />
                  <div className="absolute left-[22px] bottom-[-4px] w-[20px] h-[4px] bg-[#7c4b22] border border-black/40" />
                  <div className="absolute left-[27px] bottom-[-8px] w-[10px] h-[4px] bg-[#9a622f] border border-black/40" />
                  {isEveningToMidnight && (
                    <>
                      <div className="absolute left-[29px] bottom-[-6px] w-[2px] h-[2px] bg-[#fde68a]" />
                      <div className="absolute left-[33px] bottom-[-6px] w-[2px] h-[2px] bg-[#fde68a]" />
                    </>
                  )}
                  <div className="absolute right-[-6px] top-[5px] w-0 h-0 border-y-[4px] border-y-transparent border-l-[6px] border-l-[#94a3b8]" />
                  <div className="absolute right-[-7px] top-[10px] w-0 h-0 border-y-[3px] border-y-transparent border-l-[5px] border-l-[#64748b]" />
                  <div className="absolute right-[-12px] top-[6px] w-[5px] h-[5px] village-prop-spin">
                    <div className="absolute left-[-4px] top-[2px] w-[12px] h-[1px] bg-[#dbeafe] border border-black/30" />
                    <div className="absolute left-[2px] top-[-4px] w-[1px] h-[12px] bg-[#dbeafe] border border-black/30" />
                  </div>
                </div>
              </div>
            )}

            {milestoneFeatures.map((feature, idx) => {
              if (!isMilestoneUnlocked(feature.threshold)) return null;
              const isLatestFeature = latestMilestone?.threshold === feature.threshold;
              const animationClass = feature.threshold >= 1950000 ? "village-milestone-flash" : "village-milestone-bob";
              const isStarterSign = feature.threshold === 50000;
              return (
                <div
                  key={`milestone-feature-${feature.threshold}`}
                  className={`absolute z-[170] ${animationClass}`}
                  style={{ left: `${feature.left}%`, bottom: `${feature.bottom}%`, animationDelay: `${idx * 0.06}s` }}
                  title={`${Math.floor(feature.threshold / 10000)}万G: ${feature.title}`}
                >
                  {isStarterSign ? (
                    <>
                      <div className="absolute left-[8px] top-[12px] w-[2px] h-[12px] bg-[#7c4b22] border border-black/45" />
                      <div className="absolute left-[14px] top-[12px] w-[2px] h-[12px] bg-[#7c4b22] border border-black/45" />
                      <div
                        className={`relative w-[24px] h-[13px] border-[2px] border-black flex items-center justify-center text-[7px] leading-none text-[#111827] ${isLatestFeature ? "ring-2 ring-yellow-200 ring-offset-1 ring-offset-black/70" : ""}`}
                        style={{ background: 'linear-gradient(180deg, #fef3c7 0%, #d6b98a 100%)' }}
                      >
                        <div className="absolute inset-x-[2px] top-[1px] h-[1px] bg-white/40" />
                        <div className="absolute inset-x-[2px] bottom-[1px] h-[1px] bg-black/20" />
                        看板
                      </div>
                      <div className="absolute left-[6px] top-[24px] w-[14px] h-[2px] bg-black/30" />
                    </>
                  ) : (
                    <>
                      <div className="absolute left-[3px] top-[16px] w-[12px] h-[3px] bg-black/35 blur-[0.5px]" />
                      <div
                        className={`w-[17px] h-[17px] border border-black text-[9px] leading-none flex items-center justify-center ${isLatestFeature ? "ring-2 ring-yellow-200 ring-offset-1 ring-offset-black/70" : ""}`}
                        style={{ backgroundColor: feature.bg, color: feature.fg }}
                      >
                        {feature.glyph}
                      </div>
                      <div className="absolute left-[4px] top-[17px] w-[9px] h-[2px] bg-[#cbd5e1] border border-black/40" />
                    </>
                  )}
                  {isLatestFeature && <div className="absolute left-[-3px] top-[-3px] w-[23px] h-[23px] rounded-full border border-yellow-200/70 village-milestone-flash" />}
                </div>
              );
            })}

            <div className="absolute inset-0 z-[200] kairo-city-focus-layer pointer-events-none" style={{ background: kairoFocusGradient }} />
                </>
              )}

            <div
              className="absolute left-1/2 top-1/2 z-[260] kairo-city-map"
              style={{
                width: `${cityMapFrameSize * 100}%`,
                height: `${cityMapFrameSize * 100}%`,
                transform: `translate(-50%, -50%) scale(${cityMapFrameScale})`,
                transformOrigin: 'center center',
                background: kairoMapBaseColor
              }}
            >
              <div className="absolute inset-0 kairo-city-sky" style={{ background: kairoCitySkyGradient }} />
              <div className="absolute left-[14%] top-[4.5%] w-[21%] h-[14%] rounded-full bg-white/24 blur-[1px] pointer-events-none" />
              <div className="absolute left-[11%] top-[2.6%] w-[30%] h-[20%] rounded-full bg-[#dbeafe]/24 blur-[9px] pointer-events-none" />
              <div className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-white/10 via-white/3 to-transparent" />
              {Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={`kairo-cloud-${idx}`}
                  className="absolute kairo-cloud-drift"
                  style={{
                    top: `${7 + idx * 4}%`,
                    left: `${-24 + idx * 37}%`,
                    width: `${66 - idx * 6}px`,
                    height: `${20 - idx * 2}px`,
                    animationDelay: `${idx * -6}s`,
                    animationDuration: `${40 + idx * 7}s`,
                    opacity: 0.36 - idx * 0.06
                  }}
                >
                  <div className="absolute left-0 top-[4px] w-[52%] h-[68%] rounded-full bg-white/72" />
                  <div className="absolute left-[30%] top-0 w-[46%] h-[72%] rounded-full bg-white/66" />
                  <div className="absolute right-0 top-[6px] w-[38%] h-[64%] rounded-full bg-white/70" />
                </div>
              ))}
              <div className="absolute inset-0 kairo-city-color-grade pointer-events-none" />

              {kairoMountainLayers.map((layer, idx) => (
                <div
                  key={`kairo-mountain-${idx}`}
                  className="absolute inset-x-0 pointer-events-none"
                  style={{
                    bottom: `${layer.bottom}%`,
                    height: `${layer.height}%`,
                    opacity: layer.opacity
                  }}
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      clipPath: layer.ridge,
                      background: `linear-gradient(180deg, ${layer.colorTop} 0%, ${layer.colorBottom} 100%)`
                    }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      clipPath: layer.ridge,
                      background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.14) 0px, rgba(255,255,255,0.14) 1px, transparent 1px, transparent 6px)',
                      mixBlendMode: 'soft-light',
                      opacity: 0.4
                    }}
                  />
                  {layer.snowRidge && (
                    <div
                      className="absolute inset-0"
                      style={{
                        clipPath: layer.snowRidge,
                        background: 'linear-gradient(180deg, rgba(248,250,252,0.95) 0%, rgba(233,241,247,0.55) 72%, rgba(233,241,247,0) 100%)'
                      }}
                    />
                  )}
                </div>
              ))}
              <div
                className="absolute inset-x-0 bottom-[43.8%] h-[9%] pointer-events-none"
                style={{
                  clipPath: 'polygon(0% 100%, 5% 72%, 13% 84%, 22% 63%, 31% 80%, 40% 58%, 49% 81%, 58% 60%, 68% 79%, 77% 61%, 87% 80%, 95% 67%, 100% 76%, 100% 100%)',
                  background: 'linear-gradient(180deg, rgba(108,138,104,0.68) 0%, rgba(84,116,81,0.78) 100%)'
                }}
              />

              <div className="absolute inset-x-0 bottom-0 h-[70%] kairo-city-ground" />
              <div className="absolute inset-x-0 bottom-0 h-[70%] kairo-terrain-relief pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-[70%] kairo-terrain-texture pointer-events-none" />
              <div className="absolute inset-x-0 bottom-[33.5%] h-[3.5%] kairo-horizon-haze pointer-events-none" />
              <div className="absolute inset-x-[26%] bottom-[43.3%] h-[8.4%] kairo-foothill-fade pointer-events-none" />
              {kairoForestLineSlots.map((tree, idx) => (
                <div
                  key={`kairo-forest-line-${idx}`}
                  className="absolute pointer-events-none"
                  style={{
                    left: `${tree.left}%`,
                    bottom: `${tree.bottom}%`,
                    width: `${tree.width}%`,
                    height: `${tree.height}%`,
                    background: tree.dark
                      ? 'linear-gradient(180deg, rgba(60,95,64,0.88) 0%, rgba(43,75,52,0.92) 100%)'
                      : 'linear-gradient(180deg, rgba(85,126,79,0.8) 0%, rgba(57,91,63,0.86) 100%)',
                    clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                    opacity: 0.65
                  }}
                />
              ))}
              <div className="absolute inset-x-[28%] bottom-[22%] h-[23%] kairo-farmland-grid pointer-events-none" />
              {kairoTerraceSlots.map((terrace, idx) => (
                <div
                  key={`kairo-terrace-${idx}`}
                  className="absolute pointer-events-none"
                  style={{
                    left: `${terrace.left}%`,
                    bottom: `${terrace.bottom}%`,
                    width: `${terrace.width}%`,
                    height: `${terrace.height}%`,
                    background: `linear-gradient(180deg, rgba(236,253,245,0.15) 0%, ${terrace.tint} 100%)`,
                    border: '1px solid rgba(15,23,42,0.14)',
                    opacity: terrace.opacity
                  }}
                />
              ))}
              <div className="absolute left-[5%] bottom-[6%] w-[1.3%] h-[64%] kairo-riverbank-west" />
              <div className="absolute left-[23.9%] bottom-[6%] w-[1.3%] h-[64%] kairo-riverbank-east" />
              <div className="absolute left-[6%] bottom-[6%] w-[18%] h-[64%] kairo-city-river">
                <div className="absolute inset-0 kairo-river-depth" />
                <div className="absolute inset-0 kairo-river-current" />
                <div className="absolute inset-0 kairo-river-sparkle" />
                <div className="absolute inset-0 kairo-river-caustics" />
                <div className="absolute left-[24%] top-[12%] bottom-[12%] w-[34%] bg-[#0f4f81]/28 blur-[1px]" />
                <div className="absolute inset-x-[15%] top-[38%] h-[2px] kairo-river-caustics-line" />
                <div className="absolute inset-x-[8%] top-[17%] h-[2px] kairo-river-foam" />
                <div className="absolute inset-x-[6%] bottom-[22%] h-[2px] kairo-river-foam" style={{ animationDelay: '-1.4s' }} />
                <div className="absolute left-[9%] top-[8%] bottom-[10%] w-[1px] bg-white/24" />
                <div className="absolute right-[10%] top-[8%] bottom-[12%] w-[1px] bg-[#0f3d6a]/45" />
              </div>
              <div className="absolute left-[24.6%] bottom-[8%] w-[3.2%] h-[59%] kairo-canal">
                <div className="absolute inset-[1px] kairo-canal-inner" />
                <div className="absolute inset-x-0 top-[18%] h-[1px] bg-white/35" />
                <div className="absolute inset-x-0 bottom-[24%] h-[1px] bg-[#0f3f72]/45" />
              </div>
              {kairoRockSlots.map((rock, idx) => (
                <div
                  key={`kairo-river-rock-${idx}`}
                  className="absolute pointer-events-none"
                  style={{
                    left: `${rock.left}%`,
                    bottom: `${rock.bottom}%`,
                    width: `${rock.width}%`,
                    height: `${rock.height}%`,
                    background: 'linear-gradient(180deg, #7b8897 0%, #556271 100%)',
                    border: '1px solid rgba(15,23,42,0.28)',
                    opacity: rock.opacity,
                    zIndex: 17
                  }}
                />
              ))}

              {isTransportUnlocked && (
                <>
                  <div className="absolute inset-x-[4%] bottom-[17%] h-[6.2%] kairo-city-road" />
                  <div className="absolute inset-x-[8%] bottom-[38.2%] h-[4.6%] kairo-city-road" />
                  <div className="absolute inset-x-[12%] bottom-[50.6%] h-[3.8%] kairo-city-road opacity-95" />
                  <div className="absolute inset-x-[4%] bottom-[23%] h-[0.6%] bg-white/12 pointer-events-none z-[16]" />
                  <div className="absolute inset-x-[8%] bottom-[42.4%] h-[0.55%] bg-white/12 pointer-events-none z-[16]" />
                  <div className="absolute inset-x-[12%] bottom-[54.2%] h-[0.48%] bg-white/10 pointer-events-none z-[16]" />
                  {kairoVerticalRoads.map((road) => (
                    <div
                      key={`kairo-v-road-${road.id}`}
                      className="absolute kairo-city-road-vert"
                      style={{ left: `${road.left}%`, bottom: '17%', width: `${road.width}%`, height: '37.4%' }}
                    />
                  ))}
                  <div className="absolute inset-x-[7%] bottom-[19.2%] h-[1px] bg-[repeating-linear-gradient(90deg,#f8fafc_0px,#f8fafc_8px,transparent_8px,transparent_16px)] opacity-80" />
                  <div className="absolute inset-x-[10%] bottom-[39.8%] h-[1px] bg-[repeating-linear-gradient(90deg,#f8fafc_0px,#f8fafc_7px,transparent_7px,transparent_14px)] opacity-75" />
                  <div className="absolute inset-x-[14%] bottom-[52.2%] h-[1px] bg-[repeating-linear-gradient(90deg,#f8fafc_0px,#f8fafc_6px,transparent_6px,transparent_12px)] opacity-70" />
                  {kairoVerticalRoads.map((road) => (
                    <div
                      key={`kairo-v-road-line-${road.id}`}
                      className="absolute w-[1px] bg-[repeating-linear-gradient(180deg,#f8fafc_0px,#f8fafc_7px,transparent_7px,transparent_14px)] opacity-75"
                      style={{ left: `${road.center}%`, bottom: '18%', height: '34.2%' }}
                    />
                  ))}

                  {Array.from({ length: Math.max(1, Math.min(2, Math.floor(totalFields / 8))) }).map((_, idx) => (
                    <div
                      key={`kairo-cross-${idx}`}
                      className="absolute z-[15] flex justify-between"
                      style={{
                        left: idx === 0 ? '44.2%' : '46.5%',
                        bottom: idx === 0 ? '20.1%' : '39.1%',
                        width: idx === 0 ? '12%' : '7.8%',
                        height: idx === 0 ? '2.6%' : '4%'
                      }}
                    >
                      {Array.from({ length: 5 }).map((__, stripeIdx) => (
                        <div key={`kairo-stripe-${idx}-${stripeIdx}`} className="w-[12%] h-full bg-white/70 border border-black/20" />
                      ))}
                    </div>
                  ))}
                </>
              )}

              {hasVillageDevelopment && (
                <div
                  className="absolute left-[44.1%] bottom-[30.5%] w-[12.8%] h-[7.1%] rounded-[10px] border border-black/45 bg-gradient-to-b from-[#a1a1aa] to-[#71717a] z-[18]"
                  style={{ transform: `scale(${cityBuildingScale})`, transformOrigin: 'center bottom' }}
                >
                  <div className="absolute left-[12%] top-[18%] right-[12%] bottom-[18%] rounded-[8px] border border-white/25 bg-[#3f4a57]" />
                  <div
                    className="absolute left-[47%] top-[34%] w-[6%] h-[32%] bg-[#fde68a] kairo-light-blink"
                    style={{ opacity: cityLampCoreOpacity }}
                  />
                  <div
                    className="absolute left-[34%] top-[20%] w-[30%] h-[58%] rounded-full bg-yellow-100/55 blur-[5px]"
                    style={{ opacity: cityLampGlowOpacity * 0.92 }}
                  />
                  <div
                    className="absolute left-[29%] top-[14%] w-[40%] h-[70%] rounded-full bg-yellow-100/28 blur-[10px]"
                    style={{ opacity: cityLampGlowOpacity * 0.84 }}
                  />
                  <div
                    className="absolute left-[24%] top-[10%] w-[52%] h-[82%] rounded-full bg-[#fef3c7] blur-[14px]"
                    style={{ opacity: citySoftHaloBoost * 0.52 }}
                  />
                </div>
              )}

              {unlockedAdvancedIllustrations.map((feature, idx) => {
                const depthScale = Math.max(0.74, Math.min(1.04, 0.7 + feature.bottom / 140));
                const profile = advancedIllustrationProfiles[idx % advancedIllustrationProfiles.length];
                const windowRows = profile.type === 'tower' ? 4 : 3;
                const windowCols = profile.type === 'transit' ? 5 : 4;
                const isLatestAdvanced = latestMilestone?.threshold === feature.threshold;
                return (
                  <div
                    key={`kairo-advanced-feature-${feature.threshold}`}
                    className="absolute z-[34]"
                    style={{
                      left: `${feature.left}%`,
                      bottom: `${feature.bottom}%`,
                      transform: `translateX(-50%) scale(${depthScale * cityBuildingScale})`,
                      transformOrigin: 'center bottom'
                    }}
                    title={`${Math.floor(feature.threshold / 10000)}万G: ${feature.title}`}
                  >
                    <div className="absolute left-[4px] right-[4px] -bottom-[3px] h-[3px] rounded-full bg-black/28" />
                    <div className="relative" style={{ width: `${profile.width}px`, height: `${profile.height}px` }}>
                      <div
                        className="absolute inset-0 border-[2px] border-black"
                        style={{ background: `linear-gradient(180deg, ${profile.wallTop} 0%, ${profile.wallBottom} 100%)` }}
                      />
                      <div className="absolute inset-y-[2px] left-[2px] w-[10%] bg-white/14 pointer-events-none" />
                      <div className="absolute inset-y-0 right-0 w-[14%] bg-black/12" />
                      <div className="absolute inset-x-[2px] bottom-[2px] h-[22%] bg-gradient-to-t from-black/16 to-transparent pointer-events-none" />
                      <div className="absolute left-[2px] right-[2px] top-[2px] h-[1px] bg-white/45" />
                      <div className="absolute -top-[6px] left-[-2px] right-[-2px] h-[6px] border-[2px] border-black border-b-0" style={{ backgroundColor: profile.roof }}>
                        <div className="absolute inset-x-[2px] top-[1px] h-[1px] bg-white/30" />
                      </div>

                      <div
                        className="absolute inset-[3px] grid gap-[1px]"
                        style={{
                          gridTemplateColumns: `repeat(${windowCols}, minmax(0, 1fr))`,
                          gridTemplateRows: `repeat(${windowRows}, minmax(0, 1fr))`
                        }}
                      >
                        {Array.from({ length: windowCols * windowRows }).map((__, wIdx) => {
                          const isLit = isCityWindowLit((wIdx + 1) * (idx + 11), profile.type === 'tower' ? 8 : 0);
                          const twinkle = cityLightLevel > 0.55 && isLit && (wIdx + idx) % 9 === 0;
                          return (
                            <div
                              key={`kairo-advanced-window-${feature.threshold}-${wIdx}`}
                              className={`border border-black/30 ${twinkle ? 'kairo-light-blink' : ''}`}
                              style={{
                                backgroundColor: isLit ? '#fff4bf' : profile.window,
                                boxShadow: isLit
                                  ? `0 0 5px rgba(254,243,199,${(cityWindowGlowOpacity * 0.78).toFixed(2)}), 0 0 11px rgba(254,243,199,${(cityWindowGlowOpacity * 0.5).toFixed(2)}), 0 0 18px rgba(254,243,199,${(cityWindowGlowOpacity * 0.28).toFixed(2)}), 0 0 24px rgba(254,243,199,${(citySoftHaloBoost * 0.16).toFixed(2)})`
                                  : 'none'
                              }}
                            />
                          );
                        })}
                      </div>

                      {profile.type === 'tower' && (
                        <>
                          <div className="absolute left-[44%] -top-[12px] w-[3px] h-[6px] border border-black/45 bg-[#cbd5e1]" />
                          <div className="absolute left-[45%] -top-[15px] w-[2px] h-[2px] bg-[#fde68a]" style={{ opacity: lightDisplayGate }} />
                        </>
                      )}

                      {profile.type === 'transit' && (
                        <div className="absolute left-[8%] right-[8%] bottom-[28%] h-[2px] border border-black/35 bg-[#94a3b8]" />
                      )}

                      {profile.type === 'plant' && (
                        <>
                          <div className="absolute right-[8%] -top-[10px] w-[5px] h-[8px] border border-black/45 bg-[#6b7280]" />
                          <div className="absolute right-[9%] -top-[13px] w-[4px] h-[4px] rounded-full bg-white/60 village-smoke-rise" style={{ animationDelay: `${idx * 0.1}s` }} />
                        </>
                      )}

                      {profile.type === 'culture' && (
                        <div className="absolute left-[16%] right-[16%] bottom-[16%] h-[3px] border border-black/35 bg-[#fbcfe8]" />
                      )}

                      <div className="absolute left-[36%] bottom-0 w-[28%] h-[16%] border border-black/40 border-b-0 bg-[#7c4b22]">
                        <div className="absolute left-[42%] top-[40%] w-[2px] h-[2px] rounded-full bg-[#fde68a]" style={{ opacity: lightDisplayGate }} />
                      </div>

                      <div
                        className={`absolute -right-[3px] -top-[3px] w-[12px] h-[12px] rounded-full border border-black/65 flex items-center justify-center text-[8px] leading-none ${idx % 5 === 0 ? 'kairo-pin-bob' : ''}`}
                        style={{ backgroundColor: feature.bg, color: feature.fg }}
                      >
                        {feature.glyph}
                      </div>

                      {isLatestAdvanced && (
                        <div className="absolute -inset-[4px] rounded-[2px] border border-yellow-200/70 village-milestone-flash pointer-events-none" />
                      )}
                    </div>
                  </div>
                );
              })}

              {Array.from({ length: kairoPlottedCount }).map((_, idx) => {
                const slot = kairoPlotSlots[idx];
                const row = slot.row;
                const left = slot.left;
                const bottom = slot.bottom;
                const kind = idx % 5;
                const skylineBoost = Math.floor(totalHighrise / 3);
                const width = (7 + (kind % 2) * 1.1) * slot.scale;
                const height = Math.min(
                  14.8,
                  slot.baseHeight + (kind % 3) * 0.8 + (row >= 2 ? skylineBoost * 0.6 : skylineBoost * 0.3)
                );
                const profile = kairoBuildingProfiles[kind];
                const windowCols = profile.type === 'office' ? 4 : profile.type === 'factory' ? 3 : 3;
                const windowRows = Math.max(3, Math.min(7, Math.floor(height / 3.4)));
                const hasAwning = profile.type === 'shop';
                const hasChimney = profile.type === 'factory';
                const hasBalcony = profile.type === 'apartment';
                const hasRoofUnit = profile.type === 'office' || profile.type === 'factory';
                return (
                  <div
                    key={`kairo-block-${idx}`}
                    className="absolute z-[22]"
                    style={{
                      left: `${left}%`,
                      bottom: `${bottom}%`,
                      width: `${width}%`,
                      height: `${height}%`,
                      transform: `translateX(-50%) scale(${cityBuildingScale})`,
                      transformOrigin: 'center bottom',
                      zIndex: 26 + (kairoPlotRows.length - row) * 3,
                    }}
                  >
                    <div className="absolute left-[4%] right-[4%] -bottom-[3px] h-[3px] bg-black/28" />
                    <div
                      className="absolute inset-0 border-[2px] border-black"
                      style={{ background: `linear-gradient(180deg, ${profile.wallTop} 0%, ${profile.wallBottom} 100%)` }}
                    >
                      <div className="absolute inset-y-[2px] left-[2px] w-[10%] bg-white/12 pointer-events-none" />
                      <div className="absolute inset-y-0 right-0 w-[14%] bg-black/12" />
                      <div className="absolute inset-x-[2px] bottom-[2px] h-[22%] bg-gradient-to-t from-black/18 to-transparent pointer-events-none" />
                      <div className="absolute left-[2%] right-[2%] top-[2px] h-[1px] bg-white/45" />
                      <div className="absolute -top-[7px] left-[-2px] right-[-2px] h-[7px] border-[2px] border-black border-b-0" style={{ backgroundColor: profile.roof }}>
                        <div className="absolute inset-x-[2px] top-[1px] h-[1px] bg-white/25" />
                      </div>

                      {hasRoofUnit && (
                        <div className="absolute left-[12%] -top-[12px] w-[24%] h-[5px] border border-black/45 bg-[#9ca3af]">
                          <div className="absolute left-[2px] right-[2px] top-[1px] h-[1px] bg-white/35" />
                        </div>
                      )}

                      <div
                        className="absolute inset-[2px] grid gap-[1px]"
                        style={{
                          gridTemplateColumns: `repeat(${windowCols}, minmax(0, 1fr))`,
                          gridTemplateRows: `repeat(${windowRows}, minmax(0, 1fr))`
                        }}
                      >
                        {Array.from({ length: windowCols * windowRows }).map((__, wIdx) => {
                          const isLit = isCityWindowLit((idx + 5) * (wIdx + 7), profile.type === 'office' ? 8 : 0);
                          const twinkle = cityLightLevel > 0.58 && isLit && (wIdx + idx) % 11 === 0;
                          return (
                            <div
                              key={`kairo-window-${idx}-${wIdx}`}
                              className={`border border-black/30 ${twinkle ? 'kairo-light-blink' : ''}`}
                              style={{
                                backgroundColor: isLit ? profile.windowOn : profile.windowOff,
                                boxShadow: isLit
                                  ? `0 0 5px rgba(254,243,199,${(cityWindowGlowOpacity * 0.72).toFixed(2)}), 0 0 11px rgba(254,243,199,${(cityWindowGlowOpacity * 0.44).toFixed(2)}), 0 0 18px rgba(254,243,199,${(cityWindowGlowOpacity * 0.24).toFixed(2)}), 0 0 24px rgba(254,243,199,${(citySoftHaloBoost * 0.14).toFixed(2)})`
                                  : 'none'
                              }}
                            />
                          );
                        })}
                      </div>

                      {hasBalcony && (
                        <>
                          <div className="absolute left-[8%] right-[8%] top-[36%] h-[1px] bg-[#64748b]" />
                          <div className="absolute left-[8%] right-[8%] top-[58%] h-[1px] bg-[#64748b]" />
                        </>
                      )}

                      {hasAwning && (
                        <div className="absolute left-[10%] right-[10%] bottom-[18%] h-[8%] border border-black/35 bg-[#fde68a]">
                          <div className="absolute inset-y-0 left-[20%] w-[1px] bg-black/20" />
                          <div className="absolute inset-y-0 left-[40%] w-[1px] bg-black/20" />
                          <div className="absolute inset-y-0 left-[60%] w-[1px] bg-black/20" />
                          <div className="absolute inset-y-0 left-[80%] w-[1px] bg-black/20" />
                        </div>
                      )}

                      <div className="absolute left-[35%] bottom-0 w-[30%] h-[16%] border border-black/40 border-b-0 bg-[#7c4b22]">
                        <div className="absolute left-[44%] top-[40%] w-[12%] h-[12%] rounded-full bg-[#fef3c7]/75" style={{ opacity: lightDisplayGate }} />
                      </div>

                      {hasChimney && (
                        <>
                          <div className="absolute right-[8%] -top-[13px] w-[7px] h-[11px] border border-black/45 bg-[#6b7280]" />
                          <div className="absolute right-[8%] -top-[18px] w-[6px] h-[6px] rounded-full bg-white/55 village-smoke-rise" style={{ animationDelay: `${idx * 0.12}s` }} />
                          <div className="absolute right-[6%] -top-[22px] w-[5px] h-[5px] rounded-full bg-white/45 village-smoke-rise" style={{ animationDelay: `${idx * 0.12 + 0.7}s` }} />
                        </>
                      )}

                      <div className="absolute left-[4%] right-[4%] bottom-[2px] h-[1px]" style={{ backgroundColor: profile.accent }} />
                    </div>
                  </div>
                );
              })}

              {Array.from({ length: Math.max(0, Math.min(4, constructionSiteCount)) }).map((_, idx) => (
                <div
                  key={`kairo-construction-${idx}`}
                  className="absolute z-[24]"
                  style={{
                    left: `${34 + idx * 13}%`,
                    bottom: `${26 + (idx % 2) * 12}%`,
                    width: '10%',
                    height: '10%',
                    transform: `scale(${cityBuildingScale})`,
                    transformOrigin: 'center bottom'
                  }}
                >
                  <div className="absolute inset-0 border border-black/45 bg-[repeating-linear-gradient(135deg,#fbbf24_0px,#fbbf24_4px,#1f2937_4px,#1f2937_8px)]" />
                  <div className="absolute left-[8%] bottom-[14%] w-[4%] h-[72%] bg-[#475569]" />
                  <div className="absolute left-[8%] top-[18%] w-[56%] h-[2px] bg-[#334155] kairo-crane-swing" />
                </div>
              ))}

              {Array.from({ length: Math.min(22, 8 + totalTrees) }).map((_, idx) => (
                <div
                  key={`kairo-tree-${idx}`}
                  className="absolute z-[20]"
                  style={{ left: `${27 + (idx % 8) * 8.6 + (Math.floor(idx / 8) % 2 ? 1.8 : 0)}%`, bottom: `${25 + Math.floor(idx / 8) * 4.8}%`, transform: `scale(${0.76 + (idx % 3) * 0.08})`, transformOrigin: 'bottom center' }}
                >
                  <div className="relative w-[10px] h-[14px]">
                    <div className="absolute left-[3px] bottom-0 w-[3px] h-[4px] bg-[#6b3d18]" />
                    <div className="absolute left-0 bottom-[3px] w-[10px] h-[7px] bg-[#2f7d3b] border border-black/25" />
                    <div className="absolute left-[2px] bottom-[8px] w-[6px] h-[4px] bg-[#7bc47f]" />
                  </div>
                </div>
              ))}

              {Array.from({ length: Math.min(16, 4 + totalLamps) }).map((_, idx) => (
                <div key={`kairo-lamp-${idx}`} className="absolute z-[26]" style={{ left: `${12 + idx * 5.2}%`, bottom: `${idx % 2 === 0 ? 20.4 : 38.9}%` }}>
                  <div className="relative w-[2px] h-[11px] bg-[#1f2937]">
                    <div
                      className="absolute left-[-2px] top-[-4px] w-[6px] h-[4px] border border-black/40"
                      style={{
                        backgroundColor: cityLightLevel > 0.28 ? '#fde68a' : '#d6c278',
                        opacity: cityLampHeadOpacity
                      }}
                    />
                    <div
                      className="absolute -left-[12px] -top-[14px] w-[26px] h-[26px] rounded-full bg-yellow-100/34 blur-[4px]"
                      style={{ opacity: cityLampGlowOpacity }}
                    />
                    <div
                      className="absolute -left-[22px] -top-[24px] w-[46px] h-[46px] rounded-full bg-yellow-100/24 blur-[10px]"
                      style={{ opacity: cityLampGlowOpacity * 0.92 }}
                    />
                    <div
                      className="absolute -left-[30px] -top-[32px] w-[62px] h-[62px] rounded-full bg-yellow-100/14 blur-[14px]"
                      style={{ opacity: citySoftHaloBoost * 0.72 }}
                    />
                  </div>
                </div>
              ))}

              {isTransportUnlocked && kairoTrafficVehicles.map((vehicle) => (
                <div
                  key={`kairo-car-${vehicle.id}`}
                  className={`absolute ${vehicle.direction}`}
                  style={{
                    bottom: `${vehicle.bottom}%`,
                    animationDelay: `${vehicle.delay}s`,
                    animationDuration: `${vehicle.duration}s`,
                    zIndex: vehicle.zIndex,
                    transform: `scale(${cityVehicleScale * vehicle.scaleFactor})`,
                    transformOrigin: 'center bottom'
                  }}
                >
                  <div className="relative w-[22px] h-[12px]">
                    <div className="absolute left-[2px] right-[2px] bottom-0 h-[2px] rounded-full bg-black/35" />
                    <div
                      className="absolute left-[1px] right-[1px] top-[2px] h-[7px] border border-black/70 rounded-[2px]"
                      style={{
                        background: `linear-gradient(180deg, rgba(255,255,255,0.28) 0%, ${['#2563eb', '#dc2626', '#f59e0b', '#0f766e', '#334155'][vehicle.colorIdx % 5]} 38%, rgba(15,23,42,0.32) 100%)`
                      }}
                    />
                    <div className="absolute left-[4px] right-[5px] top-0 h-[4px] rounded-[2px] border border-black/45 bg-gradient-to-b from-[#f8fbff] to-[#bcd5eb]" />
                    <div className="absolute left-[8px] top-[1px] w-[1px] h-[2px] bg-black/25" />
                    <div className="absolute left-[12px] top-[1px] w-[1px] h-[2px] bg-black/25" />
                    <div className="absolute left-[2px] top-[4px] w-[2px] h-[2px] bg-[#fde68a]" style={{ opacity: cityVehicleHeadDotOpacity }} />
                    <div className="absolute right-[2px] top-[4px] w-[2px] h-[2px] bg-[#fde68a]" style={{ opacity: cityVehicleHeadDotOpacity }} />
                    <div className="absolute left-[-1px] top-[2px] w-[7px] h-[5px] rounded-full bg-[#fde68a] blur-[2px]" style={{ opacity: cityVehicleLightOpacity * 0.78 }} />
                    <div className="absolute right-[-1px] top-[2px] w-[7px] h-[5px] rounded-full bg-[#fde68a] blur-[2px]" style={{ opacity: cityVehicleLightOpacity * 0.78 }} />
                    <div className="absolute left-[-3px] top-[2px] w-[8px] h-[5px] rounded-full bg-[#fef3c7] blur-[3px]" style={{ opacity: cityVehicleLightOpacity * 0.5 }} />
                    <div className="absolute right-[-3px] top-[2px] w-[8px] h-[5px] rounded-full bg-[#fef3c7] blur-[3px]" style={{ opacity: cityVehicleLightOpacity * 0.5 }} />
                    <div className="absolute left-[-6px] top-[1px] w-[10px] h-[6px] rounded-full bg-[#fefce8] blur-[5px]" style={{ opacity: citySoftHaloBoost * 0.34 }} />
                    <div className="absolute right-[-6px] top-[1px] w-[10px] h-[6px] rounded-full bg-[#fefce8] blur-[5px]" style={{ opacity: citySoftHaloBoost * 0.34 }} />
                    <div className="absolute left-[2px] bottom-[2px] w-[2px] h-[1px] bg-red-300/80 kairo-light-blink" style={{ opacity: cityVehicleTailDotOpacity }} />
                    <div className="absolute right-[2px] bottom-[2px] w-[2px] h-[1px] bg-red-300/80 kairo-light-blink" style={{ opacity: cityVehicleTailDotOpacity }} />
                    <div className="absolute left-[3px] right-[3px] bottom-[2px] h-[1px] bg-black/35" />
                    <div className="absolute left-[2px] -bottom-[2px] w-[5px] h-[3px] rounded-full border border-black/60 bg-[#0f172a]" />
                    <div className="absolute right-[2px] -bottom-[2px] w-[5px] h-[3px] rounded-full border border-black/60 bg-[#0f172a]" />
                    <div className="absolute left-[3px] -bottom-[1px] w-[3px] h-[1px] rounded-full bg-gray-400/65" />
                    <div className="absolute right-[3px] -bottom-[1px] w-[3px] h-[1px] rounded-full bg-gray-400/65" />
                  </div>
                </div>
              ))}

              {isTransportUnlocked && Array.from({ length: kairoServiceCount }).map((_, idx) => (
                <div
                  key={`kairo-service-${idx}`}
                  className="absolute kairo-drive-up"
                  style={{
                    bottom: `${38 + (idx % 2) * 0.3}%`,
                    animationDelay: `${idx * 1.2}s`,
                    animationDuration: `${10 + idx * 1.6}s`,
                    zIndex: 31,
                    transform: `scale(${cityVehicleScale})`,
                    transformOrigin: 'center bottom'
                  }}
                >
                  {(() => {
                    const serviceColor = ['#f97316', '#ef4444', '#22c55e', '#2563eb', '#64748b'][idx % 5];
                    return (
                  <div className="relative w-[26px] h-[13px]">
                    <div className="absolute left-[2px] right-[2px] bottom-0 h-[2px] rounded-full bg-black/35" />
                    <div
                      className="absolute left-[1px] right-[1px] top-[3px] h-[8px] border border-black/70 rounded-[2px]"
                      style={{ background: `linear-gradient(180deg, rgba(255,255,255,0.22) 0%, ${serviceColor} 42%, rgba(15,23,42,0.34) 100%)` }}
                    />
                    <div className="absolute left-[4px] top-[1px] w-[14px] h-[4px] rounded-[2px] border border-black/45 bg-gradient-to-b from-[#ebf4ff] to-[#c6d9ee]" />
                    <div className="absolute left-[3px] right-[3px] top-[6px] h-[1px] bg-[#fef3c7]/85" style={{ opacity: lightDisplayGate }} />
                    <div className="absolute left-[3px] right-[3px] top-[8px] h-[1px] bg-[#ef4444]/55" style={{ opacity: lightDisplayGate }} />
                    <div className="absolute left-[10px] -top-[1px] w-[8px] h-[2px] rounded-[1px] bg-[#e5e7eb] border border-black/40" />
                    <div className="absolute left-[13px] -top-[2px] w-[2px] h-[1px] rounded-[1px] bg-[#f8fafc] kairo-light-blink" style={{ opacity: cityServiceBeaconOpacity }} />
                    <div className="absolute left-[2px] top-[5px] w-[2px] h-[2px] bg-[#fde68a]" style={{ opacity: cityVehicleHeadDotOpacity }} />
                    <div className="absolute right-[2px] top-[5px] w-[2px] h-[2px] bg-[#fde68a]" style={{ opacity: cityVehicleHeadDotOpacity }} />
                    <div className="absolute left-[-1px] top-[3px] w-[7px] h-[5px] rounded-full bg-[#fde68a] blur-[2px]" style={{ opacity: cityVehicleLightOpacity * 0.78 }} />
                    <div className="absolute right-[-1px] top-[3px] w-[7px] h-[5px] rounded-full bg-[#fde68a] blur-[2px]" style={{ opacity: cityVehicleLightOpacity * 0.78 }} />
                    <div className="absolute left-[-3px] top-[3px] w-[8px] h-[5px] rounded-full bg-[#fef3c7] blur-[3px]" style={{ opacity: cityVehicleLightOpacity * 0.5 }} />
                    <div className="absolute right-[-3px] top-[3px] w-[8px] h-[5px] rounded-full bg-[#fef3c7] blur-[3px]" style={{ opacity: cityVehicleLightOpacity * 0.5 }} />
                    <div className="absolute left-[-6px] top-[2px] w-[10px] h-[6px] rounded-full bg-[#fefce8] blur-[5px]" style={{ opacity: citySoftHaloBoost * 0.34 }} />
                    <div className="absolute right-[-6px] top-[2px] w-[10px] h-[6px] rounded-full bg-[#fefce8] blur-[5px]" style={{ opacity: citySoftHaloBoost * 0.34 }} />
                    <div className="absolute left-[2px] bottom-[2px] w-[2px] h-[1px] bg-red-300/85 kairo-light-blink" style={{ opacity: cityVehicleTailDotOpacity }} />
                    <div className="absolute right-[2px] bottom-[2px] w-[2px] h-[1px] bg-red-300/85 kairo-light-blink" style={{ opacity: cityVehicleTailDotOpacity }} />
                    <div className="absolute left-[3px] -bottom-[2px] w-[5px] h-[3px] rounded-full border border-black/60 bg-[#0f172a]" />
                    <div className="absolute right-[3px] -bottom-[2px] w-[5px] h-[3px] rounded-full border border-black/60 bg-[#0f172a]" />
                    <div className="absolute left-[4px] -bottom-[1px] w-[3px] h-[1px] rounded-full bg-gray-400/65" />
                    <div className="absolute right-[4px] -bottom-[1px] w-[3px] h-[1px] rounded-full bg-gray-400/65" />
                  </div>
                    );
                  })()}
                </div>
              ))}

              {Array.from({ length: kairoCitizenCount }).map((_, idx) => (
                <div
                  key={`kairo-citizen-${idx}`}
                  className={`absolute ${idx % 2 === 0 ? 'kairo-walk-lr' : 'kairo-walk-rl'}`}
                  style={{ bottom: `${idx % 2 === 0 ? 21.1 : 40.5}%`, animationDelay: `${idx * 0.7}s`, animationDuration: `${8 + (idx % 4) * 1.3}s`, zIndex: 32 }}
                >
                  <div className="relative w-3 h-5">
                    <div className="absolute top-0 left-[2px] w-[8px] h-[4px] bg-[#f6c7a6] border border-black/50" />
                    <div className="absolute top-[3px] left-0 w-[12px] h-[7px] border border-black/50" style={{ backgroundColor: ['#1d4ed8', '#166534', '#7c3aed', '#9a3412', '#be123c'][idx % 5] }} />
                    <div className="absolute bottom-0 left-[1px] w-[3px] h-[5px] bg-black" />
                    <div className="absolute bottom-0 right-[1px] w-[3px] h-[5px] bg-black" />
                  </div>
                </div>
              ))}

              {isTransportUnlocked && hasTransitHub && (
                <div className="absolute inset-x-[31%] bottom-[57%] h-[2px] bg-[#64748b] border-y border-black/35 z-[36]">
                  <div
                    className="absolute kairo-monorail-run top-[-6px] w-[46px] h-[14px] border border-black/55 bg-[#f8fafc]"
                    style={{ transform: `scale(${cityVehicleScale})`, transformOrigin: 'left bottom' }}
                  >
                    <div className="absolute inset-x-0 top-0 h-[4px] bg-gradient-to-b from-white to-[#dbeafe]" />
                    <div className="absolute left-[3px] right-[3px] top-[3px] h-[5px] border border-black/35 bg-[#93c5fd]" />
                    <div className="absolute left-[11px] top-[3px] w-[1px] h-[5px] bg-[#5d7c9c]" />
                    <div className="absolute left-[19px] top-[3px] w-[1px] h-[5px] bg-[#5d7c9c]" />
                    <div className="absolute left-[27px] top-[3px] w-[1px] h-[5px] bg-[#5d7c9c]" />
                    <div className="absolute left-[35px] top-[3px] w-[1px] h-[5px] bg-[#5d7c9c]" />
                    <div className="absolute inset-x-[2px] bottom-[2px] h-[2px] bg-[#94a3b8]" />
                    <div className="absolute right-[-4px] top-[3px] w-0 h-0 border-y-[4px] border-y-transparent border-l-[4px] border-l-[#cbd5e1]" />
                  </div>
                </div>
              )}

              {hasHarbor && (
                <div className="absolute left-[8.5%] bottom-[9.5%] w-[10.4%] h-[14.8%] z-[28]">
                  <div className="absolute inset-0 border border-black/40 bg-[#8b5e34]" />
                  <div className="absolute left-[8%] right-[8%] top-[10%] bottom-[10%] border border-black/40 bg-[#b08968]" />
                  <div className="absolute left-[22%] top-[-36%] w-[2px] h-[36%] bg-[#f8fafc] border border-black/30" />
                  <div className="absolute left-[24%] top-[-33%] w-[20%] h-[12%] bg-[#facc15] border border-black/40" />
                </div>
              )}

              <div
                className="absolute inset-0 bg-[#0b1f56]/10 pointer-events-none z-[39]"
                style={{ opacity: 0.08 + nightDensity * 0.34 }}
              />
              <div className="absolute inset-0 pointer-events-none z-[39] kairo-night-bloom-pass">
                {kairoBuildingBloomSlots.map((slot) => (
                  <React.Fragment key={`kairo-building-bloom-${slot.id}`}>
                    <div
                      className="absolute rounded-full bg-yellow-100/46 blur-[10px]"
                      style={{
                        left: `${slot.left}%`,
                        bottom: `${slot.bottom}%`,
                        width: `${slot.width}%`,
                        height: `${slot.height}%`,
                        transform: 'translateX(-50%)',
                        opacity: slot.opacity,
                        boxShadow: `0 0 24px rgba(254,243,199,${(slot.opacity * 0.62).toFixed(2)})`
                      }}
                    />
                    <div
                      className="absolute rounded-full bg-yellow-100/26 blur-[14px]"
                      style={{
                        left: `${slot.left}%`,
                        bottom: `${slot.bottom}%`,
                        width: `${slot.width * 1.34}%`,
                        height: `${slot.height * 1.32}%`,
                        transform: 'translateX(-50%)',
                        opacity: slot.opacity * 0.56
                      }}
                    />
                  </React.Fragment>
                ))}
                {kairoAdvancedBloomSlots.map((slot) => (
                  <React.Fragment key={`kairo-advanced-bloom-${slot.id}`}>
                    <div
                      className="absolute rounded-full bg-yellow-100/40 blur-[10px]"
                      style={{
                        left: `${slot.left}%`,
                        bottom: `${slot.bottom}%`,
                        width: '11.6%',
                        height: '6.8%',
                        transform: 'translateX(-50%)',
                        opacity: slot.opacity
                      }}
                    />
                    <div
                      className="absolute rounded-full bg-yellow-100/24 blur-[14px]"
                      style={{
                        left: `${slot.left}%`,
                        bottom: `${slot.bottom}%`,
                        width: '16.4%',
                        height: '9.4%',
                        transform: 'translateX(-50%)',
                        opacity: slot.opacity * 0.62
                      }}
                    />
                  </React.Fragment>
                ))}
                {kairoLampBloomSlots.map((lamp) => (
                  <React.Fragment key={`kairo-lamp-bloom-${lamp.id}`}>
                    <div
                      className="absolute rounded-full bg-yellow-100/46 blur-[8px]"
                      style={{
                        left: `${lamp.left}%`,
                        bottom: `${lamp.bottom}%`,
                        width: '10.2%',
                        height: '7.4%',
                        transform: 'translateX(-50%)',
                        opacity: lamp.opacity
                      }}
                    />
                    <div
                      className="absolute rounded-full bg-yellow-100/28 blur-[12px]"
                      style={{
                        left: `${lamp.left}%`,
                        bottom: `${lamp.bottom}%`,
                        width: '16.2%',
                        height: '11.8%',
                        transform: 'translateX(-50%)',
                        opacity: lamp.opacity * 0.78
                      }}
                    />
                    <div
                      className="absolute rounded-full bg-yellow-100/16 blur-[16px]"
                      style={{
                        left: `${lamp.left}%`,
                        bottom: `${lamp.bottom}%`,
                        width: '21.8%',
                        height: '15.6%',
                        transform: 'translateX(-50%)',
                        opacity: lamp.opacity * 0.52
                      }}
                    />
                  </React.Fragment>
                ))}
                {isTransportUnlocked && kairoTrafficVehicles.map((vehicle) => (
                  <div
                    key={`kairo-car-bloom-${vehicle.id}`}
                    className={`absolute ${vehicle.direction}`}
                    style={{
                      bottom: `${vehicle.bottom}%`,
                      animationDelay: `${vehicle.delay}s`,
                      animationDuration: `${vehicle.duration}s`,
                      transform: `scale(${cityVehicleScale * vehicle.scaleFactor})`,
                      transformOrigin: 'center bottom'
                    }}
                  >
                    <div className="relative w-[22px] h-[12px]">
                      <div className="absolute left-[-5px] top-[1px] w-[11px] h-[7px] rounded-full bg-yellow-100/52 blur-[4px]" style={{ opacity: cityVehicleLightOpacity * 0.9 }} />
                      <div className="absolute right-[-5px] top-[1px] w-[11px] h-[7px] rounded-full bg-yellow-100/52 blur-[4px]" style={{ opacity: cityVehicleLightOpacity * 0.9 }} />
                      <div className="absolute left-[-8px] top-0 w-[16px] h-[10px] rounded-full bg-yellow-100/32 blur-[7px]" style={{ opacity: cityVehicleLightOpacity * 0.76 }} />
                      <div className="absolute right-[-8px] top-0 w-[16px] h-[10px] rounded-full bg-yellow-100/32 blur-[7px]" style={{ opacity: cityVehicleLightOpacity * 0.76 }} />
                      <div className="absolute left-[-12px] top-[-1px] w-[21px] h-[12px] rounded-full bg-yellow-100/18 blur-[10px]" style={{ opacity: citySoftHaloBoost * 0.6 }} />
                      <div className="absolute right-[-12px] top-[-1px] w-[21px] h-[12px] rounded-full bg-yellow-100/18 blur-[10px]" style={{ opacity: citySoftHaloBoost * 0.6 }} />
                      <div className="absolute left-[-1px] bottom-[-1px] w-[6px] h-[4px] rounded-full bg-red-200/48 blur-[3px]" style={{ opacity: cityVehicleLightOpacity * 0.7 }} />
                      <div className="absolute right-[-1px] bottom-[-1px] w-[6px] h-[4px] rounded-full bg-red-200/48 blur-[3px]" style={{ opacity: cityVehicleLightOpacity * 0.7 }} />
                    </div>
                  </div>
                ))}
                {isTransportUnlocked && Array.from({ length: kairoServiceCount }).map((_, idx) => (
                  <div
                    key={`kairo-service-bloom-${idx}`}
                    className="absolute kairo-drive-up"
                    style={{
                      bottom: `${38 + (idx % 2) * 0.3}%`,
                      animationDelay: `${idx * 1.2}s`,
                      animationDuration: `${10 + idx * 1.6}s`,
                      transform: `scale(${cityVehicleScale})`,
                      transformOrigin: 'center bottom'
                    }}
                  >
                    <div className="relative w-[26px] h-[13px]">
                      <div className="absolute left-[-5px] top-[2px] w-[12px] h-[7px] rounded-full bg-yellow-100/52 blur-[4px]" style={{ opacity: cityVehicleLightOpacity * 0.9 }} />
                      <div className="absolute right-[-5px] top-[2px] w-[12px] h-[7px] rounded-full bg-yellow-100/52 blur-[4px]" style={{ opacity: cityVehicleLightOpacity * 0.9 }} />
                      <div className="absolute left-[-8px] top-[1px] w-[17px] h-[10px] rounded-full bg-yellow-100/32 blur-[7px]" style={{ opacity: cityVehicleLightOpacity * 0.76 }} />
                      <div className="absolute right-[-8px] top-[1px] w-[17px] h-[10px] rounded-full bg-yellow-100/32 blur-[7px]" style={{ opacity: cityVehicleLightOpacity * 0.76 }} />
                      <div className="absolute left-[-12px] top-0 w-[22px] h-[12px] rounded-full bg-yellow-100/18 blur-[10px]" style={{ opacity: citySoftHaloBoost * 0.6 }} />
                      <div className="absolute right-[-12px] top-0 w-[22px] h-[12px] rounded-full bg-yellow-100/18 blur-[10px]" style={{ opacity: citySoftHaloBoost * 0.6 }} />
                      <div className="absolute left-[0px] bottom-0 w-[6px] h-[4px] rounded-full bg-red-200/48 blur-[3px]" style={{ opacity: cityVehicleLightOpacity * 0.7 }} />
                      <div className="absolute right-[0px] bottom-0 w-[6px] h-[4px] rounded-full bg-red-200/48 blur-[3px]" style={{ opacity: cityVehicleLightOpacity * 0.7 }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="absolute top-2 left-2 px-2 py-1 bg-black/62 border border-white/70 text-[11px] z-[40]">
                CITY LV {unlockedMilestones.length}
              </div>
              <div className="absolute top-2 right-2 px-2 py-1 bg-black/60 border border-white/70 text-[11px] text-right z-[40] max-w-[68%]">
                <div className="text-yellow-200 truncate">{villagePhaseLabel}</div>
                <div className="truncate">{latestMilestone ? latestMilestone.title : '次は始まりの看板'}</div>
                <div className="text-gray-300">人口 {kairoPopulation} / 雇用 {kairoJobs}</div>
                <div className="text-gray-300">交通 {Math.min(99, 30 + kairoTrafficVehicles.length * 4)}% / 満足 {kairoSatisfaction}%</div>
                <div className="text-gray-300">拡張 {advancedDevelopmentCount}/{advancedDevelopmentTotal}</div>
                <div className="text-gray-300">時刻 {villageClockLabel} / 夜度 {Math.round(cityLightLevel * 100)}%</div>
              </div>

              <div className="absolute left-1/2 -translate-x-1/2 bottom-11 z-[40] px-3 py-1 border border-white/70 bg-black/62 text-[11px] text-center min-w-[200px]">
                税収 {villageTaxLabel} ・ 住居 {totalHouses} ・ 中層 {totalMidrise} ・ 高層 {totalHighrise}
              </div>

              <div className="absolute right-[2px] bottom-[2px] z-[41] flex items-end gap-2">
                <div className="p-[3px] rounded-[4px] bg-black/70 border border-white/70 kairo-pin-bob">
                  <PixelCharacter type={villagerCharType} size={28} />
                </div>
                <div className="relative max-w-[190px] px-2 py-1 border border-black/70 bg-[#f8fafc]/95 rounded-[5px] text-[11px] leading-snug text-[#111827]">
                  <div className="absolute left-[-5px] bottom-[7px] w-[8px] h-[8px] bg-[#f8fafc] border-l border-b border-black/70 rotate-45" />
                  <div className="relative">
                    <div className="text-[10px] text-[#7c2d12] mb-[2px]">{villagerName}</div>
                    <div>{villagerComment}</div>
                  </div>
                </div>
              </div>
            </div>

            {!isCityOnlyZoom && (
              <>
                <div className="absolute top-2 left-2 px-2 py-1 bg-black/55 border border-white/70 text-[11px] z-[180]">
                  Village Lv {unlockedMilestones.length}
                </div>
                <div className="absolute top-2 right-2 px-2 py-1 bg-black/55 border border-white/70 text-[11px] text-right z-[180] max-w-[65%]">
                  <div className="text-yellow-200 truncate">{villagePhaseLabel}</div>
                  <div className="truncate">{latestMilestone ? latestMilestone.title : "次は始まりの看板"}</div>
                  <div className="text-gray-300">住居{totalHouses}・中層{totalMidrise}・高層{totalHighrise}</div>
                  <div className="text-gray-300">交通{totalCars + totalServiceVehicles}・公共{totalFacilities}・農地{totalFields}</div>
                  <div className="text-gray-300">{phaseProgress}% ・ 時刻 {villageClockLabel}</div>
                </div>
              </>
            )}

            </div>
          </div>
        </DqWindow>

        <DqWindow title="むらの はってん ようす">
          <div className="space-y-2 mt-2">
            <div className="p-2 border-[2px] border-white/60 bg-black/40 rounded-[4px]">
              <div className="text-[13px]">
                現在段階: <span className="text-yellow-200">{villagePhaseLabel}</span>
              </div>
              <div className="text-[11px] text-gray-300 mt-1">
                次の目標: {nextMilestone ? `${Math.floor(nextMilestone.threshold / 10000)}万G で ${nextMilestone.title}` : "すべての発展イベントを達成しました"}
              </div>
              <div className="fc-progress mt-2">
                <div className="fc-progress-fill bg-emerald-400" style={{ width: `${phaseProgress}%` }} />
              </div>
              <div className="text-[11px] text-right text-gray-300 mt-1">{phaseProgress}%</div>
              <div className="mt-2 grid grid-cols-2 gap-1 text-[11px] text-gray-200">
                <div className="border border-white/20 px-1 py-[2px] bg-black/25">人口: {Math.max(24, totalHouses * 4 + totalMidrise * 18 + totalHighrise * 36)}人</div>
                <div className="border border-white/20 px-1 py-[2px] bg-black/25">雇用: {Math.max(12, totalFacilities * 22 + totalMidrise * 6)}枠</div>
                <div className="border border-white/20 px-1 py-[2px] bg-black/25">交通量: {totalCars + totalServiceVehicles}/{Math.max(12, totalMidrise + totalHighrise * 2 + 10)}</div>
                <div className="border border-white/20 px-1 py-[2px] bg-black/25">公共満足: {Math.min(99, 42 + unlockedMilestones.length * 2)}%</div>
              </div>
            </div>

            <div className="p-2 border-[2px] border-white/60 bg-black/30 rounded-[4px]">
              <div className="text-[12px] text-yellow-200 mb-1">直近の発展イベント</div>
              <div className="space-y-1 max-h-[92px] overflow-y-auto custom-scrollbar pr-1">
                {recentUnlockedMilestones.length > 0 ? recentUnlockedMilestones.map((item) => (
                  <div key={`recent-${item.threshold}`} className="text-[11px]">
                    <span className="text-gray-300">{Math.floor(item.threshold / 10000)}万G:</span> {item.title}
                  </div>
                )) : (
                  <div className="text-[11px] text-gray-300">まだ発展イベントがありません</div>
                )}
              </div>
            </div>

            <div className="p-2 border-[2px] border-white/60 bg-black/25 rounded-[4px]">
              <div className="text-[12px] text-yellow-200 mb-1">発展チェック (5万〜{Math.floor(MAX_VILLAGE_PROFIT_TARGET / 10000)}万)</div>
              <div className="space-y-1 max-h-[150px] overflow-y-auto custom-scrollbar pr-1">
                {VILLAGE_MILESTONES.map((item, idx) => {
                  const unlocked = isMilestoneUnlocked(item.threshold);
                  return (
                    <div key={`check-${item.threshold}`} className={`text-[11px] px-1 py-[2px] border ${unlocked ? "border-yellow-300/55 bg-yellow-500/10 text-yellow-100" : "border-white/20 bg-black/20 text-gray-400"}`}>
                      <span className="inline-block w-[16px] text-center">{unlocked ? "済" : "未"}</span>
                      <span className="mr-1">{idx + 1}.</span>
                      <span className="mr-1">{Math.floor(item.threshold / 10000)}万</span>
                      <span>{item.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {visibleVillageContributors.length > 0 ? visibleVillageContributors.map((entry) => (
              <div key={`village-${entry.userName}`} className="p-2 border-[2px] border-white/60 bg-black/40 rounded-[4px]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className={`p-1 rounded-[4px] shrink-0 ${getBgColorByLevel(entry.charInfo.level)} ${getBorderClassByLevel(entry.charInfo.level)}`}>
                      <PixelCharacter type={entry.charInfo.charType} size={28} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[14px] font-bold truncate">{entry.userName}</div>
                      <div className="text-[11px] text-gray-300">利益 {formatG(entry.profit)} / 発展 {entry.points}pt</div>
                    </div>
                  </div>
                  <div className="text-[11px] text-yellow-200 text-right whitespace-nowrap">
                    <div>家 {entry.houses}</div>
                    <div>施設 {entry.facilities} 乗り物 {entry.vehicles}</div>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-[3px]">
                  {Array.from({ length: Math.min(12, entry.points) }).map((_, idx) => (
                    <div key={`pt-${entry.userName}-${idx}`} className="w-2 h-2 bg-yellow-300 border border-black" />
                  ))}
                  {entry.points > 12 && <span className="text-[11px] text-gray-300">+{entry.points - 12}</span>}
                  {entry.points === 0 && <span className="text-[11px] text-gray-300">まだ発展ポイントがありません</span>}
                </div>
              </div>
            )) : (
              <div className="p-2 border-[2px] border-white/40 bg-black/25 rounded-[4px] text-[11px] text-gray-300">
                利益がまだ記録されていません
              </div>
            )}
          </div>
        </DqWindow>
      </div>
    );
  };

  const renderMap = () => {
    const selectedClient = clients.find(c => String(c.id) === selectedClientId);
    const sortedClientsForMap = sortClientsByMode(clients, mapCsvSort);
    const highlightedArea = selectedClient?.area || null;
    const highlightedCode = highlightedArea ? AREA_TO_MAP_CODE[highlightedArea] : null;
    const selectedClientOwnerName = selectedClient
      ? resolveClientOwnerName(selectedClient)
      : null;
    const selectedClientOwnerChar = selectedClientOwnerName ? getCharInfo(selectedClientOwnerName) : null;

    return (
      <div className="space-y-4 animate-fadeIn p-4 pb-20">
        <DqWindow title="クエスト" className="relative">
        <div className="absolute top-2 right-2 z-10 flex gap-2">
          <button onClick={() => setMapZoom(Math.max(0.6, mapZoom - 0.2))} className="bg-black border-[2px] border-white w-8 h-8 rounded text-white flex items-center justify-center font-bold pb-1 hover:bg-white/20">-</button>
          <button onClick={() => setMapZoom(Math.min(2, mapZoom + 0.2))} className="bg-black border-[2px] border-white w-8 h-8 rounded text-white flex items-center justify-center font-bold pb-1 hover:bg-white/20">+</button>
        </div>
        
        <div className="bg-[#003366] border-[2px] border-blue-400 rounded-[4px] h-[300px] mt-2 flex items-center justify-center overflow-hidden">
          <div className="relative" style={{ width: '320px', height: '300px', transform: `scale(${mapZoom * 0.9})`, transformOrigin: 'center' }}>
            {/* 日本地図のドット表示 */}
            {JAPAN_MAP_PIXELS.map((row, y) => 
              row.split('').map((char, x) => {
                if (char === '.') return null;
                const isHighlightedPixel = highlightedCode === char;
                return (
                  <div
                    key={`map-${x}-${y}`}
                    className="absolute w-[10px] h-[10px] transition-all duration-200"
                    style={{
                      left: x * 10,
                      top: y * 10,
                      backgroundColor: isHighlightedPixel ? '#fde047' : MAP_COLORS[char],
                      boxShadow: isHighlightedPixel ? '0 0 7px rgba(253,224,71,0.95)' : 'none',
                      filter: isHighlightedPixel ? 'brightness(1.25)' : 'none',
                      zIndex: isHighlightedPixel ? 5 : 1,
                    }}
                  />
                );
              })
            )}

            {/* エリア名ラベル */}
            {AREA_LABELS.map(({ area, label, x, y }) => {
              const isHighlightedLabel = highlightedArea === area;
              return (
                <div
                  key={`label-${area}`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 px-1 rounded pointer-events-none select-none font-bold ${
                    isHighlightedLabel ? 'text-yellow-200 bg-black/75' : 'text-white bg-black/55'
                  }`}
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    fontSize: '11px',
                    lineHeight: 1.1,
                    letterSpacing: '0.04em',
                    textShadow: '0 1px 2px rgba(0,0,0,0.95)',
                    boxShadow: isHighlightedLabel ? '0 0 8px rgba(253,224,71,0.6)' : 'none',
                    zIndex: isHighlightedLabel ? 24 : 12,
                  }}
                >
                  {label}
                </div>
              );
            })}
            
            {/* クライアント(施設)ピン */}
            {clients.map(client => {
              const coords = MAP_COORDS[client.area];
              if (!coords) return null;
              const isSelected = selectedClientId === String(client.id);
              const isDone = client.status === '契約済み';
              
              return (
                <div 
                  key={`pin-${client.id}`} 
                  className={`absolute w-6 h-6 -ml-3 -mt-3 flex items-center justify-center cursor-pointer z-20 transition-transform ${isSelected ? 'scale-150 animate-bounce' : 'hover:scale-125'}`}
                  style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
                  onClick={() => setSelectedClientId(String(client.id))}
                >
                  <div className={`w-3 h-3 rounded-full border-[2px] border-black shadow-md ${isDone ? 'bg-gray-500' : isSelected ? 'bg-red-500' : 'bg-yellow-400'}`}></div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4">
          <div className="text-[15px] mb-2">▼ もくてきちを えらぶ</div>
          <select 
            className="w-full bg-black border-[3px] border-white text-white p-2 rounded-[4px] font-dq focus:outline-none focus:border-yellow-300 text-[15px]"
            value={selectedClientId}
            onChange={(e) => setSelectedClientId(e.target.value)}
          >
            <option value="">-- えらんでください --</option>
            {sortedClientsForMap.map(c => (
              <option key={c.id} value={c.id}>
                {c.area}・{c.name} ({c.status})
              </option>
            ))}
          </select>
        </div>

        {/* CSV取り込みボタン */}
        <div className="mt-4 border-t-[2px] border-dashed border-gray-600 pt-3">
          <div className="text-[13px] text-gray-300 mb-2">▼ ひょうじ/しゅつりょく ならび</div>
          <div className="flex flex-wrap gap-2 mb-3">
            {MAP_CSV_SORT_OPTIONS.map((option) => (
              <button
                key={`csv-sort-${option.value}`}
                onClick={() => setMapCsvSort(option.value)}
                className={`px-3 py-1 border-[2px] rounded-[4px] text-[13px] transition-colors ${
                  mapCsvSort === option.value
                    ? 'bg-white text-black border-white'
                    : 'bg-black text-white border-gray-500 hover:border-white'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="text-[14px] text-yellow-300 mb-2">▼ しせつデータ(CSV)を よみこむ</div>
          <div className="flex flex-wrap gap-2">
            <label className="cursor-pointer inline-block bg-black border-[2px] border-white text-white px-4 py-2 rounded-[4px] hover:bg-white/20 transition-colors text-[14px] sm:text-[15px]">
              ▶ CSVファイルを えらぶ <input type="file" accept=".csv" className="hidden" onChange={handleFileUpload} />
            </label>
            <button
              onClick={handleExportClientsCsv}
              className="inline-block bg-black border-[2px] border-white text-white px-4 py-2 rounded-[4px] hover:bg-white/20 transition-colors text-[14px] sm:text-[15px]"
            >
              ▶ CSVを しゅつりょく
            </button>
          </div>
        </div>
      </DqWindow>

      {/* 選択中クライアントの進捗を編集して報告するUI */}
      {selectedClientId && editProgress && (
        <DqWindow title="しんちょく の ほうこく">
          {selectedClientOwnerName && selectedClientOwnerChar && (
            <div className="mt-2 mb-3 p-2 border-[2px] border-white/60 bg-black/40 rounded-[4px] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <div className={`p-1 rounded-[4px] shrink-0 ${getBgColorByLevel(selectedClientOwnerChar.level)} ${getBorderClassByLevel(selectedClientOwnerChar.level)}`}>
                  <PixelCharacter type={selectedClientOwnerChar.charType} size={26} />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] text-gray-300 leading-none mb-1">たんとうしゃ</div>
                  <div className="text-[14px] font-bold text-white truncate">{selectedClientOwnerName}</div>
                </div>
              </div>
              <div className="text-[12px] text-yellow-200 whitespace-nowrap">{selectedClientOwnerChar.className}</div>
            </div>
          )}
          <div className="space-y-3 mt-2">
            <div className="flex items-center justify-between bg-white/5 p-2 rounded">
              <span className="text-[14px] sm:text-[15px]">耳 ヒアリング</span>
              <div className="flex items-center gap-2">
                <input 
                  type="number" 
                  value={editProgress.hearing} 
                  onChange={e => setEditProgress({...editProgress, hearing: parseInt(e.target.value, 10) || 0})} 
                  className="w-16 sm:w-20 bg-black border-[2px] border-white text-right p-1 text-[15px] focus:border-yellow-300 focus:outline-none" 
                  min="0" 
                />
                <span className="text-[15px]">件</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between bg-white/5 p-2 rounded">
              <span className="text-[14px] sm:text-[15px]">巻 見積もり</span>
              <div className="flex items-center gap-2">
                <input 
                  type="number" 
                  value={editProgress.estimate} 
                  onChange={e => setEditProgress({...editProgress, estimate: parseInt(e.target.value, 10) || 0})} 
                  className="w-16 sm:w-20 bg-black border-[2px] border-white text-right p-1 text-[15px] focus:border-yellow-300 focus:outline-none" 
                  min="0" 
                />
                <span className="text-[15px]">件</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between bg-white/5 p-2 rounded">
              <span className="text-[14px] sm:text-[15px]">冠 契約</span>
              <div className="flex items-center gap-2">
                <input 
                  type="number" 
                  value={editProgress.contract} 
                  onChange={e => setEditProgress({...editProgress, contract: parseInt(e.target.value, 10) || 0})} 
                  className="w-16 sm:w-20 bg-black border-[2px] border-white text-right p-1 text-[15px] focus:border-yellow-300 focus:outline-none" 
                  min="0" 
                />
                <span className="text-[15px]">件</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between bg-white/5 p-2 rounded">
              <span className="text-[14px] sm:text-[15px]">利益（円）</span>
              <div className="flex items-center gap-2">
                <input 
                  type="number" 
                  value={editProgress.profit} 
                  onChange={e => setEditProgress({...editProgress, profit: parseInt(e.target.value, 10) || 0})} 
                  className="w-24 sm:w-32 bg-black border-[2px] border-white text-right p-1 text-[15px] focus:border-yellow-300 focus:outline-none" 
                  min="0" 
                />
                <span className="text-[15px]">G</span>
              </div>
            </div>
          </div>
          
          <div className="mt-4 pt-3 border-t-[2px] border-dashed border-gray-600">
            <DqCommand onClick={handleReport}>
              ギルドに ほうこくする
            </DqCommand>
          </div>
        </DqWindow>
      )}
      </div>
    );
  };

  const renderGuild = () => (
    <div className="space-y-4 animate-fadeIn p-4 pb-20">
      <div className="flex gap-2 mb-2">
        <button 
          onClick={() => setGuildTab('sales')}
          className={`flex-1 py-2 border-[3px] rounded-[4px] text-[14px] sm:text-[15px] font-bold transition-colors ${guildTab === 'sales' ? 'bg-white text-black border-white' : 'bg-black text-white border-gray-500 hover:border-white'}`}
        >
          ランキング
        </button>
        <button 
          onClick={() => setGuildTab('logs')}
          className={`flex-1 py-2 border-[3px] rounded-[4px] text-[14px] sm:text-[15px] font-bold transition-colors ${guildTab === 'logs' ? 'bg-white text-black border-white' : 'bg-black text-white border-gray-500 hover:border-white'}`}
        >
          ぼうけんのきろく
        </button>
      </div>

      {guildTab === 'sales' ? (
        <DqWindow title="うりあげ・こうけんしゃ" className="mt-4">
          <div className="space-y-3 mt-2">
            {profitRankingUsers.length > 0 ? profitRankingUsers.map(([userName, data], index) => {
              const charInfo = getCharInfo(userName);
              const rank = index + 1;
              const rankColor = rank === 1 ? 'text-yellow-300' : rank === 2 ? 'text-gray-300' : rank === 3 ? 'text-orange-400' : 'text-white';
              
              return (
                <div key={userName} 
                  className={`flex items-center gap-3 p-2 rounded-[4px] border-[2px] cursor-pointer hover:bg-white/10 transition-colors ${userName === user.name ? 'border-yellow-300 bg-white/5' : 'border-gray-700'}`}
                  onClick={() => setSelectedUserProfile(userName)}
                >
                  <div className={`text-[19px] font-bold w-6 text-center ${rankColor}`}>{rank}</div>
                  <div className={`p-1 rounded-[4px] ${getBgColorByLevel(charInfo.level)} ${getBorderClassByLevel(charInfo.level)}`}>
                    <PixelCharacter type={charInfo.charType} size={32} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[15px] font-bold truncate">{userName}</div>
                    <div className="text-[12px] text-gray-400">Lv.{charInfo.level} {charInfo.className}</div>
                  </div>
                  <div className="text-right text-[14px]">
                    <div className="text-yellow-200">{formatG(data.profit)}</div>
                    <div className="text-gray-400 text-[11px]">売上 {formatG(data.sales)}</div>
                  </div>
                </div>
              );
            }) : (
              <div className="text-[13px] text-gray-300 border-[2px] border-white/30 bg-black/25 rounded-[4px] p-3">
                利益が記録されるとランキングに表示されます
              </div>
            )}
          </div>
        </DqWindow>
      ) : (
        <DqWindow title="さいきんの できごと" className="mt-4">
          <div className="space-y-4 mt-2">
            {logs.map((log) => {
              const charInfo = getCharInfo(log.userName);
              return (
                <div key={log.id} className="border-b-[2px] border-dashed border-gray-700 pb-3 last:border-0">
                  <div className="flex justify-between text-[13px] text-gray-400 mb-1">
                    <span>{log.date}</span>
                    <span>◆ {log.area}</span>
                  </div>
                  <div className="flex gap-3 items-start">
                    <div 
                      className={`relative cursor-pointer hover:opacity-80 transition-opacity mt-5 p-1 rounded border border-gray-600 ${getBgColorByLevel(charInfo.level)}`}
                      onClick={() => setSelectedUserProfile(log.userName)}
                    >
                      <PixelCharacter type={charInfo.charType} size={28} />
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-10 p-[2px] border-[2px] border-white bg-[#0d218b] animate-bounce-slow">
                        <PixelActionBadge type={getActionBadgeType(log.actionType)} size={24} />
                      </div>
                    </div>
                    <div className="flex-1 text-[14px] sm:text-[15px] leading-relaxed">
                      <span className="font-bold text-yellow-200 cursor-pointer hover:underline" onClick={() => setSelectedUserProfile(log.userName)}>
                        {log.userName}
                      </span>
                      は<br/>
                      {log.clientName}で<br/>
                      <span className="text-green-300">「{log.actionType}」</span> を ほうこく！
                      {log.profit > 0 && (
                        <div className="text-yellow-300 mt-1 animate-pulse font-bold">
                          + {formatG(log.profit)} の りえき
                        </div>
                      )}
                      {log.profit < 0 && (
                        <div className="text-red-400 mt-1 font-bold">
                          {formatG(log.profit)} の へんどうが ありました
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </DqWindow>
      )}
    </div>
  );

  return (
    <div className="fc-shell min-h-[100dvh] bg-neutral-900 text-white font-sans flex justify-center items-center sm:p-4 md:p-8">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=BIZ+UDPGothic:wght@400;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=DotGothic16&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
        :root { color-scheme: dark; }
        .fc-shell {
          --fc-blue-0: #03081f;
          --fc-blue-1: #0b1a72;
          --fc-blue-2: #10238f;
          --fc-blue-3: #2338bf;
          --fc-text: #f8faff;
          --fc-accent: #f6dc4f;
          --fc-border: #ffffff;
          --fc-shadow: #000000;
          background: var(--fc-blue-0);
        }
        .fc-shell,
        .fc-shell * {
          -webkit-font-smoothing: antialiased;
          text-rendering: optimizeLegibility;
        }
        .font-dq {
          font-family: 'BIZ UDPGothic', 'Hiragino Kaku Gothic ProN', 'Yu Gothic UI', 'Meiryo', sans-serif;
          line-height: 1.65;
          letter-spacing: 0.01em;
        }
        .font-dq-title { font-family: 'Press Start 2P', 'DotGothic16', monospace; line-height: 1.15; letter-spacing: 0.03em; }
        .dq-logo {
          display: inline-block;
          color: #f6dc4f;
          font-weight: 700;
          font-family: 'Press Start 2P', 'DotGothic16', monospace;
          letter-spacing: 0.02em;
          transform: none;
        }
        .dq-title-shadow { 
          text-shadow:
            -2px 0 0 #000, 2px 0 0 #000, 0 -2px 0 #000, 0 2px 0 #000,
            -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000,
            0 4px 0 #11207a;
        }
        .fc-frame {
          background: var(--fc-blue-1);
          border: 4px solid var(--fc-border);
          box-shadow: 0 0 0 4px var(--fc-blue-1), 0 0 0 8px var(--fc-border), 8px 8px 0 var(--fc-shadow);
        }
        .fc-header {
          background: var(--fc-blue-1);
          border-bottom: 3px solid var(--fc-border);
        }
        .fc-main {
          position: relative;
          background: repeating-linear-gradient(0deg, #0b1a72 0px, #0b1a72 6px, #10238f 6px, #10238f 12px);
          overflow-x: hidden;
          overflow-y: auto;
        }
        .fc-main::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgc2hhcGUtcmVuZGVyaW5nPSJjcmlzcEVkZ2VzIj4KICA8cmVjdCB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgZmlsbD0iIzFmNGVhOCIvPgogIDxyZWN0IHg9IjAiIHk9IjEwIiB3aWR0aD0iMTI4IiBoZWlnaHQ9IjMiIGZpbGw9IiMyZjY5Y2YiLz4KICA8cmVjdCB4PSIwIiB5PSIzNCIgd2lkdGg9IjEyOCIgaGVpZ2h0PSIzIiBmaWxsPSIjMmY2OWNmIi8+CiAgPHJlY3QgeD0iMCIgeT0iNjYiIHdpZHRoPSIxMjgiIGhlaWdodD0iMyIgZmlsbD0iIzJmNjljZiIvPgogIDxyZWN0IHg9IjAiIHk9IjEwMiIgd2lkdGg9IjEyOCIgaGVpZ2h0PSIzIiBmaWxsPSIjMmY2OWNmIi8+CgogIDxyZWN0IHg9IjgiIHk9IjEyIiB3aWR0aD0iNjgiIGhlaWdodD0iNTIiIGZpbGw9IiMyZDhkM2QiLz4KICA8cmVjdCB4PSIyMCIgeT0iNjAiIHdpZHRoPSI3MiIgaGVpZ2h0PSIzMCIgZmlsbD0iIzJkOGQzZCIvPgogIDxyZWN0IHg9IjgyIiB5PSIyNCIgd2lkdGg9IjM4IiBoZWlnaHQ9IjQ0IiBmaWxsPSIjMmQ4ZDNkIi8+CiAgPHJlY3QgeD0iNzIiIHk9Ijc2IiB3aWR0aD0iNDgiIGhlaWdodD0iMzYiIGZpbGw9IiMyZDhkM2QiLz4KCiAgPHJlY3QgeD0iMTQiIHk9IjE2IiB3aWR0aD0iMTQiIGhlaWdodD0iNSIgZmlsbD0iIzQ5YTg1NyIvPgogIDxyZWN0IHg9IjU2IiB5PSIxOCIgd2lkdGg9IjE4IiBoZWlnaHQ9IjUiIGZpbGw9IiM0OWE4NTciLz4KICA8cmVjdCB4PSIzMCIgeT0iNjQiIHdpZHRoPSIyMCIgaGVpZ2h0PSI1IiBmaWxsPSIjNDlhODU3Ii8+CiAgPHJlY3QgeD0iODYiIHk9IjMwIiB3aWR0aD0iMTYiIGhlaWdodD0iNSIgZmlsbD0iIzQ5YTg1NyIvPgogIDxyZWN0IHg9Ijg4IiB5PSI4MCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjUiIGZpbGw9IiM0OWE4NTciLz4KCiAgPHJlY3QgeD0iMjQiIHk9IjQwIiB3aWR0aD0iNjIiIGhlaWdodD0iOCIgZmlsbD0iI2I4OWI2MiIvPgogIDxyZWN0IHg9IjUyIiB5PSI0MCIgd2lkdGg9IjgiIGhlaWdodD0iNTIiIGZpbGw9IiNiODliNjIiLz4KICA8cmVjdCB4PSIzMCIgeT0iNzIiIHdpZHRoPSI2NCIgaGVpZ2h0PSI4IiBmaWxsPSIjYjg5YjYyIi8+CiAgPHJlY3QgeD0iODgiIHk9IjkyIiB3aWR0aD0iMjIiIGhlaWdodD0iNiIgZmlsbD0iI2I4OWI2MiIvPgoKICA8cmVjdCB4PSIyMCIgeT0iMjYiIHdpZHRoPSIxNCIgaGVpZ2h0PSIzIiBmaWxsPSIjYjkxYzFjIi8+CiAgPHJlY3QgeD0iMjIiIHk9IjI5IiB3aWR0aD0iMTAiIGhlaWdodD0iOCIgZmlsbD0iI2Y4ZmFmYyIvPgogIDxyZWN0IHg9IjI2IiB5PSIzMiIgd2lkdGg9IjIiIGhlaWdodD0iNSIgZmlsbD0iIzMzNDE1NSIvPgogIDxyZWN0IHg9IjM0IiB5PSIzMCIgd2lkdGg9IjQiIGhlaWdodD0iMiIgZmlsbD0iIzE2YTM0YSIvPgogIDxyZWN0IHg9IjM1IiB5PSIyOSIgd2lkdGg9IjIiIGhlaWdodD0iNCIgZmlsbD0iIzE2YTM0YSIvPgoKICA8cmVjdCB4PSI2MCIgeT0iNTIiIHdpZHRoPSIxNCIgaGVpZ2h0PSIzIiBmaWxsPSIjYjkxYzFjIi8+CiAgPHJlY3QgeD0iNjIiIHk9IjU1IiB3aWR0aD0iMTAiIGhlaWdodD0iOCIgZmlsbD0iI2Y4ZmFmYyIvPgogIDxyZWN0IHg9IjY2IiB5PSI1OCIgd2lkdGg9IjIiIGhlaWdodD0iNSIgZmlsbD0iIzMzNDE1NSIvPgogIDxyZWN0IHg9Ijc0IiB5PSI1NiIgd2lkdGg9IjQiIGhlaWdodD0iMiIgZmlsbD0iIzE2YTM0YSIvPgogIDxyZWN0IHg9Ijc1IiB5PSI1NSIgd2lkdGg9IjIiIGhlaWdodD0iNCIgZmlsbD0iIzE2YTM0YSIvPgoKICA8cmVjdCB4PSI5MCIgeT0iMzYiIHdpZHRoPSIxNCIgaGVpZ2h0PSIzIiBmaWxsPSIjYjkxYzFjIi8+CiAgPHJlY3QgeD0iOTIiIHk9IjM5IiB3aWR0aD0iMTAiIGhlaWdodD0iOCIgZmlsbD0iI2Y4ZmFmYyIvPgogIDxyZWN0IHg9Ijk2IiB5PSI0MiIgd2lkdGg9IjIiIGhlaWdodD0iNSIgZmlsbD0iIzMzNDE1NSIvPgogIDxyZWN0IHg9IjEwNCIgeT0iNDAiIHdpZHRoPSI0IiBoZWlnaHQ9IjIiIGZpbGw9IiMxNmEzNGEiLz4KICA8cmVjdCB4PSIxMDUiIHk9IjM5IiB3aWR0aD0iMiIgaGVpZ2h0PSI0IiBmaWxsPSIjMTZhMzRhIi8+CgogIDxyZWN0IHg9Ijg2IiB5PSI4NiIgd2lkdGg9IjE0IiBoZWlnaHQ9IjMiIGZpbGw9IiNiOTFjMWMiLz4KICA8cmVjdCB4PSI4OCIgeT0iODkiIHdpZHRoPSIxMCIgaGVpZ2h0PSI4IiBmaWxsPSIjZjhmYWZjIi8+CiAgPHJlY3QgeD0iOTIiIHk9IjkyIiB3aWR0aD0iMiIgaGVpZ2h0PSI1IiBmaWxsPSIjMzM0MTU1Ii8+CiAgPHJlY3QgeD0iMTAwIiB5PSI5MCIgd2lkdGg9IjQiIGhlaWdodD0iMiIgZmlsbD0iIzE2YTM0YSIvPgogIDxyZWN0IHg9IjEwMSIgeT0iODkiIHdpZHRoPSIyIiBoZWlnaHQ9IjQiIGZpbGw9IiMxNmEzNGEiLz4KPC9zdmc+');
          background-size: 220px 220px;
          background-repeat: repeat;
          background-position: center top;
          image-rendering: pixelated;
          opacity: 0.34;
          pointer-events: none;
          z-index: 0;
        }
        .fc-main > div {
          position: relative;
          z-index: 1;
        }
        .fc-window {
          background: var(--fc-blue-2);
          border: 3px solid var(--fc-border);
          box-shadow: inset 0 0 0 2px #0a1b74, inset 0 0 0 4px var(--fc-border), 4px 4px 0 var(--fc-shadow);
          border-radius: 0 !important;
        }
        .fc-window-title {
          background: var(--fc-blue-2);
          border: 2px solid var(--fc-border);
          line-height: 1.2;
        }
        .fc-command {
          color: var(--fc-text);
        }
        .fc-command:hover,
        .fc-command:focus-visible {
          background: rgba(246, 220, 79, 0.18);
        }
        .fc-command.is-disabled {
          opacity: 0.45;
          color: #94a3b8;
          cursor: not-allowed;
        }
        .fc-command-cursor {
          color: var(--fc-accent);
        }
        .fc-progress {
          width: 100%;
          height: 10px;
          background: #000;
          border: 2px solid var(--fc-border);
          box-shadow: inset 0 0 0 2px #0a1b74;
          position: relative;
          margin-top: 0.5rem;
          overflow: hidden;
        }
        .fc-progress-fill {
          height: 100%;
        }
        .fc-nav {
          background: var(--fc-blue-1);
          border-top: 3px solid var(--fc-border);
        }
        .fc-nav-btn {
          flex: 1 1 0;
          width: auto;
          min-height: 48px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 2px solid transparent;
          color: var(--fc-text);
          transition: none;
        }
        .fc-nav-btn:hover {
          border-color: var(--fc-border);
          background: #1a2da8;
        }
        .fc-nav-btn.is-active {
          border-color: var(--fc-border);
          background: var(--fc-blue-3);
          color: var(--fc-accent);
        }
        .fc-nav-caret {
          font-size: 13px;
          line-height: 1;
          opacity: 0;
          margin-bottom: 0.14rem;
        }
        .fc-nav-caret.is-active {
          opacity: 1;
          animation: blink 1s step-end infinite;
        }
        .fc-shell button,
        .fc-shell input,
        .fc-shell select,
        .fc-shell textarea {
          border-radius: 0 !important;
          font-family: 'BIZ UDPGothic', 'Hiragino Kaku Gothic ProN', 'Yu Gothic UI', 'Meiryo', sans-serif;
        }
        .fc-shell .text-\\[9px\\] { font-size: 10px !important; line-height: 1.45 !important; }
        .fc-shell .text-\\[10px\\] { font-size: 11px !important; line-height: 1.45 !important; }
        .fc-shell .text-\\[11px\\] { font-size: 12px !important; line-height: 1.5 !important; }
        .fc-shell input,
        .fc-shell select,
        .fc-shell textarea {
          background: #0d218b !important;
          color: #fff !important;
          border-color: #fff !important;
          box-shadow: inset 0 0 0 1px #051053;
        }
        .fc-shell .bg-black {
          background-color: #0d218b !important;
        }
        .fc-shell .text-yellow-300,
        .fc-shell .text-yellow-200 {
          color: #f6dc4f !important;
        }
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #061350; border: 1px solid #fff; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #fff; border-radius: 0; }
        .nav-safe-area { padding-bottom: max(0.5rem, env(safe-area-inset-bottom)); }
        @keyframes village-window-blink { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        .village-window { animation: village-window-blink 1.8s steps(2, end) infinite; }
        @keyframes village-cart-run { 0% { left: -14%; } 100% { left: 104%; } }
        .village-cart-run { left: -14%; animation: village-cart-run 9s linear infinite; }
        @keyframes village-car-run { 0% { left: -10%; } 100% { left: 106%; } }
        .village-car-run { left: -10%; animation: village-car-run 10s linear infinite; }
        @keyframes village-car-run-rev { 0% { left: 106%; } 100% { left: -10%; } }
        .village-car-run-rev { left: 106%; animation: village-car-run-rev 10s linear infinite; }
        @keyframes village-service-run { 0% { left: 104%; } 100% { left: -12%; } }
        .village-service-run { left: 104%; animation: village-service-run 12s linear infinite; }
        @keyframes village-walker-run { 0% { left: 104%; } 100% { left: -10%; } }
        .village-walker-run { left: 104%; animation: village-walker-run 12s linear infinite; }
        @keyframes village-boat-run { 0% { left: 9%; } 100% { left: 20%; } }
        .village-boat-run { left: 9%; animation: village-boat-run 14s ease-in-out infinite alternate; }
        @keyframes village-water-shimmer { 0%, 100% { opacity: 0.25; } 50% { opacity: 1; } }
        .village-water-shimmer { animation: village-water-shimmer 1.4s steps(2, end) infinite; }
        @keyframes village-smoke-rise { 0% { transform: translateY(0) scale(1); opacity: 0.7; } 100% { transform: translateY(-10px) scale(1.5); opacity: 0; } }
        .village-smoke-rise { animation: village-smoke-rise 2.6s ease-out infinite; }
        @keyframes village-windmill-spin { 0% { transform: translate(-50%, -50%) rotate(0deg); } 100% { transform: translate(-50%, -50%) rotate(360deg); } }
        .village-windmill-spin { animation: village-windmill-spin 5s linear infinite; }
        @keyframes village-cloud-drift { 0% { transform: translateX(0); } 100% { transform: translateX(22px); } }
        .village-cloud-drift { animation: village-cloud-drift 44s linear infinite alternate; }
        @keyframes village-bird-fly {
          0% { transform: translateX(0) translateY(0); }
          25% { transform: translateX(30vw) translateY(-4px); }
          55% { transform: translateX(58vw) translateY(2px); }
          100% { transform: translateX(116vw) translateY(-3px); }
        }
        .village-bird-fly { animation: village-bird-fly 26s linear infinite; }
        @keyframes village-reed-sway { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(8deg); } }
        .village-reed-sway { transform-origin: bottom center; animation: village-reed-sway 2.8s ease-in-out infinite; }
        @keyframes village-banner-wave {
          0%, 100% { transform: scaleX(1); filter: brightness(1); }
          50% { transform: scaleX(0.86); filter: brightness(1.08); }
        }
        .village-banner-wave { transform-origin: left center; animation: village-banner-wave 1.2s steps(2, end) infinite; }
        @keyframes village-signal-blink { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
        .village-signal-blink { animation: village-signal-blink 0.9s steps(2, end) infinite; }
        @keyframes village-crane-swing {
          0%, 100% { transform: rotate(-3deg); transform-origin: left center; }
          50% { transform: rotate(3deg); transform-origin: left center; }
        }
        .village-crane-swing { animation: village-crane-swing 3.6s ease-in-out infinite; }
        @keyframes village-airship-fly { 0% { left: -22%; top: 12%; } 45% { left: 40%; top: 7%; } 100% { left: 108%; top: 12%; } }
        .village-airship-run { left: -22%; top: 12%; animation: village-airship-fly 18s linear infinite; }
        @keyframes village-prop-spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        .village-prop-spin { animation: village-prop-spin 0.7s linear infinite; }
        .kairo-zoom-backdrop {
          background: #6aa9dc;
        }
        .kairo-city-focus-layer {
          background: #6aa9dc;
        }
        .kairo-city-map {
          image-rendering: pixelated;
          background: #7ac1ee;
        }
        .kairo-day-cycle-haze {
          background:
            radial-gradient(ellipse at 46% 32%, rgba(255, 200, 124, 0.28) 0%, rgba(255, 200, 124, 0) 52%),
            linear-gradient(180deg, rgba(251, 146, 60, 0.18) 0%, rgba(251, 146, 60, 0) 56%);
        }
        .kairo-day-cycle-night {
          background: linear-gradient(180deg, rgba(7, 24, 58, 0.64) 0%, rgba(9, 26, 48, 0.52) 44%, rgba(8, 20, 40, 0.36) 100%);
        }
        .kairo-city-sky {
          background: linear-gradient(180deg, #9bd9ff 0%, #80c9f6 40%, #6eb5e4 62%, transparent 100%);
        }
        .kairo-city-color-grade {
          background:
            radial-gradient(ellipse at 52% 58%, rgba(255, 243, 205, 0.11) 0%, rgba(255, 243, 205, 0) 56%),
            linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, rgba(10, 35, 68, 0.08) 100%);
          mix-blend-mode: soft-light;
          opacity: 0.7;
        }
        .kairo-city-ground {
          background: linear-gradient(180deg, #83c564 0%, #6fb357 45%, #5c9b47 100%);
        }
        .kairo-foothill-fade {
          background: linear-gradient(180deg, rgba(128, 167, 105, 0.54) 0%, rgba(92, 132, 83, 0.84) 100%);
          clip-path: polygon(0% 100%, 5% 72%, 12% 83%, 20% 64%, 29% 79%, 39% 57%, 47% 79%, 57% 60%, 67% 78%, 76% 59%, 85% 79%, 93% 67%, 100% 76%, 100% 100%);
          opacity: 0.9;
        }
        .kairo-farmland-grid {
          background:
            repeating-linear-gradient(0deg, rgba(54, 96, 49, 0.2) 0px, rgba(54, 96, 49, 0.2) 1px, transparent 1px, transparent 9px),
            repeating-linear-gradient(90deg, rgba(35, 74, 36, 0.16) 0px, rgba(35, 74, 36, 0.16) 1px, transparent 1px, transparent 11px);
          opacity: 0.6;
        }
        .kairo-terrain-relief {
          background:
            radial-gradient(ellipse at 18% 72%, rgba(111, 179, 87, 0.52) 0%, rgba(111, 179, 87, 0) 56%),
            radial-gradient(ellipse at 52% 58%, rgba(94, 155, 71, 0.34) 0%, rgba(94, 155, 71, 0) 62%),
            radial-gradient(ellipse at 84% 66%, rgba(95, 156, 73, 0.42) 0%, rgba(95, 156, 73, 0) 58%);
        }
        .kairo-terrain-texture {
          background:
            repeating-linear-gradient(120deg, rgba(255, 255, 255, 0.09) 0px, rgba(255, 255, 255, 0.09) 1px, transparent 1px, transparent 6px),
            repeating-linear-gradient(60deg, rgba(50, 90, 40, 0.15) 0px, rgba(50, 90, 40, 0.15) 1px, transparent 1px, transparent 7px),
            linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(0, 0, 0, 0.08) 100%);
          opacity: 0.55;
        }
        .kairo-horizon-haze {
          background: linear-gradient(180deg, rgba(210, 232, 243, 0.34) 0%, rgba(210, 232, 243, 0) 100%);
        }
        .kairo-riverbank-west,
        .kairo-riverbank-east {
          border: 1px solid rgba(38, 64, 32, 0.45);
          background:
            repeating-linear-gradient(180deg, rgba(166, 140, 92, 0.32) 0px, rgba(166, 140, 92, 0.32) 2px, rgba(108, 146, 79, 0.15) 2px, rgba(108, 146, 79, 0.15) 5px),
            linear-gradient(180deg, #8a7248 0%, #6f8f4f 52%, #5d7f44 100%);
        }
        .kairo-city-river {
          border: 1px solid rgba(231, 244, 255, 0.5);
          box-shadow:
            inset 0 0 0 1px rgba(17, 44, 76, 0.32),
            inset 0 8px 14px rgba(255, 255, 255, 0.16),
            inset 0 -10px 16px rgba(7, 34, 67, 0.35);
          background: linear-gradient(180deg, #5da9e8 0%, #3f86cb 52%, #2b5f96 100%);
          clip-path: polygon(16% 0%, 88% 0%, 100% 10%, 94% 28%, 82% 46%, 91% 67%, 70% 100%, 20% 100%, 0% 83%, 6% 62%, 0% 42%, 8% 19%);
          overflow: hidden;
        }
        .kairo-river-depth {
          background:
            radial-gradient(ellipse at 22% 14%, rgba(171, 223, 255, 0.24) 0%, rgba(171, 223, 255, 0) 48%),
            radial-gradient(ellipse at 64% 70%, rgba(21, 76, 128, 0.42) 0%, rgba(21, 76, 128, 0) 52%),
            radial-gradient(ellipse at 84% 38%, rgba(168, 218, 252, 0.18) 0%, rgba(168, 218, 252, 0) 45%);
        }
        @keyframes kairo-river-flow {
          0% { background-position: 0 0, 0 0, 0 0; }
          100% { background-position: 0 36px, 0 22px, 0 14px; }
        }
        .kairo-river-current {
          background:
            repeating-linear-gradient(180deg, rgba(223, 242, 255, 0.24) 0px, rgba(223, 242, 255, 0.24) 1px, transparent 1px, transparent 5px),
            repeating-linear-gradient(180deg, rgba(26, 79, 132, 0.2) 0px, rgba(26, 79, 132, 0.2) 2px, transparent 2px, transparent 8px),
            linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, rgba(7, 47, 90, 0.1) 100%);
          mix-blend-mode: screen;
          animation: kairo-river-flow 3.2s linear infinite;
        }
        @keyframes kairo-river-glint {
          0%, 100% { opacity: 0.18; transform: translateY(0); }
          50% { opacity: 0.46; transform: translateY(1px); }
        }
        .kairo-river-sparkle {
          background:
            radial-gradient(circle at 26% 23%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0) 12%),
            radial-gradient(circle at 60% 42%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0) 10%),
            radial-gradient(circle at 72% 76%, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0) 11%);
          animation: kairo-river-glint 2.4s ease-in-out infinite;
        }
        @keyframes kairo-river-caustics-drift {
          0% { background-position: 0 0, 0 0; }
          100% { background-position: 0 28px, 0 18px; }
        }
        .kairo-river-caustics {
          background:
            repeating-linear-gradient(180deg, rgba(186, 230, 253, 0.22) 0px, rgba(186, 230, 253, 0.22) 1px, transparent 1px, transparent 6px),
            repeating-linear-gradient(180deg, rgba(125, 211, 252, 0.16) 0px, rgba(125, 211, 252, 0.16) 1px, transparent 1px, transparent 9px);
          mix-blend-mode: screen;
          animation: kairo-river-caustics-drift 2.8s linear infinite;
          opacity: 0.5;
        }
        @keyframes kairo-river-caustics-line-shift {
          0% { transform: translateX(-2px); opacity: 0.26; }
          100% { transform: translateX(2px); opacity: 0.48; }
        }
        .kairo-river-caustics-line {
          background: linear-gradient(90deg, transparent 0%, rgba(224, 242, 254, 0.68) 30%, rgba(224, 242, 254, 0.2) 100%);
          animation: kairo-river-caustics-line-shift 1.8s ease-in-out infinite alternate;
        }
        @keyframes kairo-river-foam-shift {
          0% { transform: translateX(0); opacity: 0.65; }
          100% { transform: translateX(6px); opacity: 0.35; }
        }
        .kairo-river-foam {
          background: repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.82) 0px, rgba(255, 255, 255, 0.82) 4px, transparent 4px, transparent 8px);
          animation: kairo-river-foam-shift 2.6s linear infinite alternate;
        }
        .kairo-canal {
          border-left: 1px solid rgba(233, 244, 255, 0.64);
          border-right: 1px solid rgba(233, 244, 255, 0.52);
          background: linear-gradient(180deg, rgba(183, 210, 233, 0.5) 0%, rgba(151, 187, 216, 0.38) 100%);
        }
        .kairo-canal-inner {
          background:
            repeating-linear-gradient(180deg, rgba(219, 234, 254, 0.4) 0px, rgba(219, 234, 254, 0.4) 2px, transparent 2px, transparent 6px),
            linear-gradient(180deg, #71b0e3 0%, #4f8ec8 58%, #356ca2 100%);
        }
        .kairo-city-road {
          border-top: 1px solid rgba(0, 0, 0, 0.55);
          border-bottom: 1px solid rgba(0, 0, 0, 0.55);
          background: linear-gradient(180deg, #6b7280 0%, #3f4752 100%);
        }
        .kairo-city-road-vert {
          border-left: 1px solid rgba(0, 0, 0, 0.55);
          border-right: 1px solid rgba(0, 0, 0, 0.55);
          background: linear-gradient(90deg, #4b5563 0%, #6b7280 50%, #4b5563 100%);
        }
        @keyframes kairo-cloud-drift { 0% { transform: translateX(0); } 100% { transform: translateX(122%); } }
        .kairo-cloud-drift { animation: kairo-cloud-drift 44s linear infinite; }
        .kairo-night-bloom-pass {
          mix-blend-mode: screen;
          filter: blur(0.8px) saturate(1.24) brightness(1.12);
        }
        @keyframes kairo-light-blink { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
        .kairo-light-blink { animation: kairo-light-blink 1s steps(2, end) infinite; }
        @keyframes kairo-pin-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
        .kairo-pin-bob { animation: kairo-pin-bob 1.8s steps(2, end) infinite; }
        @keyframes kairo-crane-swing { 0%, 100% { transform: rotate(-3deg); transform-origin: left center; } 50% { transform: rotate(3deg); transform-origin: left center; } }
        .kairo-crane-swing { animation: kairo-crane-swing 3.8s ease-in-out infinite; }
        @keyframes kairo-drive-lr { 0% { left: -12%; } 100% { left: 106%; } }
        .kairo-drive-lr { left: -12%; animation: kairo-drive-lr 9s linear infinite; }
        @keyframes kairo-drive-rl { 0% { left: 106%; } 100% { left: -12%; } }
        .kairo-drive-rl { left: 106%; animation: kairo-drive-rl 9s linear infinite; }
        @keyframes kairo-drive-up { 0% { left: 55%; bottom: 16%; } 100% { left: 55%; bottom: 53%; } }
        .kairo-drive-up { left: 55%; animation: kairo-drive-up 10s linear infinite; }
        @keyframes kairo-walk-lr { 0% { left: -8%; } 100% { left: 105%; } }
        .kairo-walk-lr { left: -8%; animation: kairo-walk-lr 10s linear infinite; }
        @keyframes kairo-walk-rl { 0% { left: 105%; } 100% { left: -8%; } }
        .kairo-walk-rl { left: 105%; animation: kairo-walk-rl 10s linear infinite; }
        @keyframes kairo-monorail-run { 0% { left: -12%; } 100% { left: 108%; } }
        .kairo-monorail-run { left: -12%; animation: kairo-monorail-run 11s linear infinite; }
        @keyframes village-milestone-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
        .village-milestone-bob { animation: village-milestone-bob 2.2s steps(2, end) infinite; }
        @keyframes village-milestone-flash { 0%, 100% { opacity: 0.8; transform: scale(1); } 50% { opacity: 1; transform: scale(1.08); } }
        .village-milestone-flash { animation: village-milestone-flash 1.1s ease-in-out infinite; }
        @media (max-width: 640px) {
          .fc-frame {
            border-width: 0;
            box-shadow: none;
          }
        }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        .animate-blink { animation: blink 1s step-end infinite; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out forwards; }
        @keyframes bounce-slow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        .animate-bounce-slow { animation: bounce-slow 1.8s steps(2, end) infinite; }
      `}} />

      <div className="fc-frame w-full h-[100dvh] overflow-hidden relative font-dq flex flex-col sm:h-[85vh] sm:max-h-[900px] sm:min-h-[600px] sm:max-w-[450px]">
        
        {/* ヘッダー */}
        <header className="fc-header p-3 text-center shrink-0 z-20">
          <h1 className="dq-logo text-[14px] sm:text-[16px] font-dq-title dq-title-shadow mt-1">Kaientai Quest</h1>
        </header>

        {/* メインコンテンツ */}
        <main className="fc-main flex-1 overflow-y-auto custom-scrollbar relative">
          <div className="min-h-full">
            {currentScreen === 'home' && renderHome()}
            {currentScreen === 'village' && renderVillage()}
            {currentScreen === 'map' && renderMap()}
            {currentScreen === 'guild' && renderGuild()}
          </div>
        </main>

        {/* ナビゲーションバー */}
        <nav className="fc-nav absolute bottom-0 left-0 w-full pt-2 px-2 nav-safe-area flex items-center gap-1 z-30 shrink-0">
          <button 
            onClick={() => setCurrentScreen('home')}
            className={`fc-nav-btn ${currentScreen === 'home' ? 'is-active' : ''}`}
          >
            <span className={`fc-nav-caret ${currentScreen === 'home' ? 'is-active' : ''}`}>▼</span>
            <span className="text-[11px] leading-none whitespace-nowrap">じょうたい</span>
          </button>
          <button 
            onClick={() => setCurrentScreen('village')}
            className={`fc-nav-btn ${currentScreen === 'village' ? 'is-active' : ''}`}
          >
            <span className={`fc-nav-caret ${currentScreen === 'village' ? 'is-active' : ''}`}>▼</span>
            <span className="text-[11px] leading-none whitespace-nowrap">かいえんたい村</span>
          </button>
          <button 
            onClick={() => setCurrentScreen('map')}
            className={`fc-nav-btn ${currentScreen === 'map' ? 'is-active' : ''}`}
          >
            <span className={`fc-nav-caret ${currentScreen === 'map' ? 'is-active' : ''}`}>▼</span>
            <span className="text-[11px] leading-none whitespace-nowrap">ぼうけん</span>
          </button>
          <button 
            onClick={() => setCurrentScreen('guild')}
            className={`fc-nav-btn ${currentScreen === 'guild' ? 'is-active' : ''}`}
          >
            <span className={`fc-nav-caret ${currentScreen === 'guild' ? 'is-active' : ''}`}>▼</span>
            <span className="text-[11px] leading-none whitespace-nowrap">きろく</span>
          </button>
        </nav>

        {/* アクション結果ポップアップ */}
        {popup.show && (
          <div className="absolute inset-0 z-40 flex items-center justify-center p-4 pointer-events-none">
            <div className="absolute inset-0 bg-black/40 animate-fadeIn" />
            <DqWindow className={`w-full relative z-50 animate-fadeIn ${popup.isHighlight ? 'border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.5)]' : ''}`}>
              <div className="whitespace-pre-wrap text-[17px] leading-loose">
                {popup.message}
              </div>
              <div className="absolute bottom-2 right-4 animate-blink text-[20px]">▶</div>
            </DqWindow>
          </div>
        )}

        {/* プロフィール詳細モーダル */}
        {renderUserProfileModal()}

      </div>
    </div>
  );
}




