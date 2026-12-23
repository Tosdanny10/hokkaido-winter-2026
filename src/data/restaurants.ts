import { L } from './links'
import type { BookingStatus, IllustrationKey } from './types'

export interface Restaurant {
  id: string
  name: string
  ja: string
  placeId?: string
  mapQuery: string
  day: string
  when: string
  genre: string
  icon: IllustrationKey
  description: string
  /** 已訂位餐廳的確認內容（依確認信整理，不含訂位編號、姓名、聯絡方式與金額） */
  reservation?: { label: string; value: string }[]
  tips: string[]
  officialUrl?: string
  tabelogUrl?: string
  tabelogExact?: boolean
  bookingUrl?: string
  bookingLabel?: string
  booking: BookingStatus
}

/** 美食指南（依行程順序；不含任何價格或消費金額） */
export const restaurants: Restaurant[] = [
  {
    id: 'seicomart', name: 'Seicomart Hot Chef 豬排丼', ja: 'セイコーマート ホットシェフ カツ丼', mapQuery: '札幌駅 セイコーマート',
    day: 'DAY 01', when: '12/25 12:45', genre: '超商現做熱食', icon: 'bowl',
    description: '北海道在地超商 Seicomart 的店內廚房「Hot Chef」現做熱食，豬排丼是招牌。買了就能吃，不會耽誤 14:30 的巴士。',
    tips: ['不是每家分店都有 Hot Chef，出發前用官方店舖搜尋找札幌站附近的分店。', '豬排丼供應依分店與時段而定。'],
    officialUrl: L.hotchef, bookingUrl: L.seicomartStore, bookingLabel: '店舖搜尋', booking: 'free',
  },
  {
    id: 'daimaru-d1', name: '草莓與海膽：大丸札幌店 B1', ja: '大丸札幌店 地下1階', placeId: 'daimaru', mapQuery: '大丸札幌店',
    day: 'DAY 01', when: '12/25 13:15–13:50', genre: '百貨地下食品', icon: 'fruit',
    description: '搭河童 Liner 前在札幌站直通的大丸 B1 買草莓；海鮮櫃位有盒裝海膽（箱うに）就一起買，帶到悠樂草庵當晚吃。',
    tips: ['海膽不保證有貨，冬天常見進口品，買前看產地與期限。', '生海膽請店家附保冷劑、當天吃完，不要帶回台灣。'],
    officialUrl: L.daimaru, booking: 'free',
  },
  {
    id: 'soan-meals', name: '悠樂草庵 早餐・晚餐', ja: '定山渓 ゆらく草庵', placeId: 'yurakusoan', mapQuery: '定山渓 ゆらく草庵',
    day: 'DAY 01–03', when: '12/25、12/26 晚餐；12/26、12/27 早餐', genre: '飯店餐食', icon: 'bowl',
    description: '晚餐暫定在飯店內用餐。已寄信詢問是否包含早晚餐、能否加購，尚待飯店回覆。',
    tips: ['溫泉街多數餐廳傍晚就打烊，如飯店無法提供晚餐請提早決定替代方案。'],
    officialUrl: L.yurakusoan, booking: 'pending',
  },
  {
    id: 'secret-curry', name: '秘密のカレー部屋', ja: '秘密のカレー部屋', placeId: 'kazemachi', mapQuery: 'カゼマチマートと燻製デザイン研究所 定山渓',
    day: 'DAY 02', when: '12/26（六）12:00', genre: '完全預約制咖哩', icon: 'curry',
    description: '定山溪「山ノ風マチ」裡的完全預約制咖哩店，店址只告知預約客人，網站只標示集合地點。',
    reservation: [
      { label: '日期時間', value: '2026/12/26（六）12:00' },
      { label: '人數', value: '2 位' },
      { label: '餐點', value: '秘密咖哩套餐（全 5 品）：定番牛肉咖哩 1、季節限定咖哩 1' },
      { label: '加點', value: '100% 牛肉漢堡排（150g）1、炸牛排（附起司粉）1、炸蝦 1 尾' },
      { label: '集合', value: '11:55 前到「カゼマチマートと燻製デザイン研究所」（札幌市南区定山渓温泉西2-3）' },
    ],
    tips: ['當天不接受點餐或追加。', '依店家預約頁：用餐限至 12:45 左右；無法對應食物過敏；取消須於前一天 20:00 前辦理。', '請勿在社群網站公開入口位置。'],
    bookingUrl: L.secretCurry, bookingLabel: '店家預約頁', booking: 'confirmed',
  },
  {
    id: 'amenohi', name: '雨ノ日と雪ノ日', ja: '雨ノ日と雪ノ日', placeId: 'amenohi', mapQuery: '雨ノ日と雪ノ日 定山渓',
    day: 'DAY 02', when: '12/26 14:15', genre: '森林咖啡廳', icon: 'coffee',
    description: '定山溪溫泉旅館集團經營的森林咖啡廳，招牌是用自家菜園與在地食材做的義式冰淇淋。',
    tips: ['依資料來源公休日為星期一、二；年末營業時間請先確認。'],
    tabelogUrl: L.amenohiTabelog, tabelogExact: true, booking: 'free',
  },
  {
    id: 'kani-kato', name: '蟹鮨 加藤 札幌', ja: '蟹鮨 加藤 札幌', placeId: 'kani-kato', mapQuery: '蟹鮨 加藤 札幌 南3条西1丁目',
    day: 'DAY 03', when: '12/27（日）13:00–15:00', genre: '螃蟹・江戶前壽司', icon: 'crab',
    description: '北海道螃蟹批發商加藤水產直營，極上螃蟹與江戶前壽司。',
    reservation: [
      { label: '日期時間', value: '2026/12/27（日）13:00' },
      { label: '人數', value: '2 位' },
      { label: '座位', value: '餐桌座位（テーブル席）' },
      { label: '餐點', value: '三大蟹豪華滿足方案（三大蟹を食べつくせる豪華満足プラン）× 2' },
      { label: '地址', value: '北海道札幌市中央区南三条西1丁目12-17-5' },
    ],
    tips: ['午餐最後點餐 14:30。', '超過 30 分鐘未到且聯絡不上可能視為取消；遲到務必先聯絡。'],
    officialUrl: L.kaniKato, bookingUrl: L.kaniKatoTablecheck, bookingLabel: 'TableCheck 店家頁', booking: 'confirmed',
  },
  {
    id: 'fruit', name: '水果採買：九州屋', ja: '丸井今井 札幌本店 大通館', placeId: 'marui-imai', mapQuery: '丸井今井 札幌本店 大通館',
    day: 'DAY 03', when: '12/27 17:20–17:40', genre: '高級水果', icon: 'fruit',
    description: '目標：甘王草莓（あまおう）、栃愛香草莓（とちあいか）、白草莓、陽光麝香葡萄（シャインマスカット）。草莓優先，葡萄看庫存。買回 Vessel Inn 冰起來當宵夜。',
    tips: ['丸井今井大通館地下樓層營業至 20:00。', '「九州屋」櫃位未能由公開資料查證，請出發前確認。', '備選：大丸札幌店 B1。'],
    booking: 'free',
  },
  {
    id: 'yoshiushi', name: '富良野和牛 よしうし', ja: 'ふらの和牛 よしうし', placeId: 'yoshiushi', mapQuery: 'ふらの和牛よしうし 札幌本店',
    day: 'DAY 03', when: '12/27（日）18:30–20:45', genre: '和牛燒肉割烹', icon: 'meat',
    description: '富良野和牛生產者直營的燒肉割烹，招牌「焼きすき」與「だししゃぶ」。',
    reservation: [
      { label: '日期時間', value: '2026/12/27（日）18:30' },
      { label: '人數', value: '2 位' },
      { label: '用餐時間', value: '2 小時 15 分鐘（至 20:45）' },
      { label: '內容', value: '只預訂座位，現場點餐；座位未指定' },
      { label: '地址', value: '北海道札幌市中央区南4条西2丁目11-7 TOMORUビル3階' },
    ],
    tips: ['須由預訂人本人到店。', '當天取消會收取取消費；變更或取消請用 Tabelog App。'],
    officialUrl: L.yoshiushiReserve, tabelogUrl: L.yoshiushiTabelog, tabelogExact: true, booking: 'confirmed',
  },
  {
    id: 'vessel-breakfast', name: 'Vessel Inn 早餐', ja: 'ベッセルイン 朝食', placeId: 'vessel', mapQuery: 'ベッセルイン札幌中島公園',
    day: 'DAY 04', when: '12/28 早上（6:00–9:30 最後入場）', genre: '飯店早餐', icon: 'sushi',
    description: '目前訂房不含早餐。飯店回信表示早餐券可在入住時或住宿期間到 1 樓櫃檯購買。',
    tips: ['7:00 左右開始人多，建議 6:45 前入場。'],
    officialUrl: L.vessel, booking: 'pending',
  },
  {
    id: 'zenan', name: 'おたる政寿司 ぜん庵', ja: 'おたる政寿司 ぜん庵', placeId: 'zenan', mapQuery: 'おたる政寿司 ぜん庵 色内1-2-1',
    day: 'DAY 04', when: '12/28（一）11:30–13:00', genre: '運河景觀壽司', icon: 'sushi',
    description: '小樽老字號政壽司的運河店，就在小樽運河對面，大窗戶可以邊看運河邊吃壽司。',
    reservation: [
      { label: '日期時間', value: '2026/12/28（一）11:30（午餐 90 分鐘制）' },
      { label: '人數', value: '2 位' },
      { label: '座位', value: '靠窗座位（窓際），面向運河' },
      { label: '餐點', value: '2 人限定運河景觀座位方案（含蝦夷鮑魚排）' },
      { label: '備註', value: '不加芥末 1 位；無食物過敏' },
      { label: '地址', value: '北海道小樽市色内1-2-1' },
    ],
    tips: ['超過 30 分鐘未到且聯絡不上可能視為取消。', '座位無法現場更換；前一天起取消會收取取消費。', '公休日為星期四。'],
    bookingUrl: L.zenanReserve, bookingLabel: 'TableCheck 店家頁', booking: 'confirmed',
  },
]
