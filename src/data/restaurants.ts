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
  tips: string[]
  officialUrl?: string
  tabelogUrl?: string
  tabelogExact?: boolean
  bookingUrl?: string
  booking?: BookingStatus
  bookingText: string
}

/** 美食指南（不含任何價格或消費金額） */
export const restaurants: Restaurant[] = [
  {
    id: 'chain-lunch', name: '連鎖店簡單午餐', ja: 'セイコーマート・松屋・吉野家', mapQuery: '札幌駅 セイコーマート',
    day: 'DAY 01', when: '12/25 12:45', genre: '超商・丼飯', icon: 'bowl',
    description: '第一天時間緊湊，札幌站周邊選擇 Seicomart（北海道在地超商，店內熱食很受歡迎）、松屋或吉野家快速用餐。',
    tips: ['不安排湯咖哩或需要長時間排隊的名店。', '14:15 前要到河童 Liner 乘車處。'],
    officialUrl: L.seicomart, bookingText: '不需訂位',
  },
  {
    id: 'kaiseki', name: '悠樂草庵 會席料理', ja: '会席料理', placeId: 'yurakusoan', mapQuery: '定山渓 ゆらく草庵',
    day: 'DAY 01・02', when: '12/25、12/26 18:00', genre: '飯店會席', icon: 'bowl',
    description: '兩晚在飯店享用會席料理；早餐同樣在飯店。',
    tips: ['用餐時間與是否包含早晚餐，入住時與櫃檯確認。'],
    officialUrl: L.yurakusoan, booking: 'check', bookingText: '需向飯店確認',
  },
  {
    id: 'momijitei', name: '生そば 紅葉亭', ja: '生そば 紅葉亭', placeId: 'momijitei', mapQuery: '生そば 紅葉亭 定山渓',
    day: 'DAY 02', when: '12/26 12:00', genre: '手打蕎麥麵', icon: 'bowl',
    description: '定山溪溫泉街的老字號蕎麥麵店，使用石臼磨的蕎麥粉，每天手打。冬天推薦熱的天婦羅蕎麥麵。',
    tips: ['依資料來源公休日為星期三（部分資料寫三、四）；年末營業請先確認。'],
    tabelogUrl: L.momijiteiTabelog, tabelogExact: true, bookingText: '不需訂位',
  },
  {
    id: 'amenohi', name: '雨ノ日と雪ノ日', ja: '雨ノ日と雪ノ日', placeId: 'amenohi', mapQuery: '雨ノ日と雪ノ日 定山渓',
    day: 'DAY 02', when: '12/26 14:00', genre: '森林咖啡廳', icon: 'coffee',
    description: '由定山溪溫泉旅館集團經營的森林咖啡廳，招牌是美瑛娟珊牛奶義式冰淇淋，也有自家菜園蔬菜做的料理。',
    tips: ['依資料來源公休日為星期一、二，營業到傍晚。', '從溫泉街中心步行約 10 分鐘。'],
    tabelogUrl: L.amenohiTabelog, tabelogExact: true, bookingText: '不需訂位',
  },
  {
    id: 'yonaki', name: '宵夜拉麵', ja: '夜鳴きそば', placeId: 'yurakusoan', mapQuery: '定山渓 ゆらく草庵',
    day: 'DAY 01・02', when: '22:00', genre: '飯店宵夜', icon: 'ramen',
    description: '泡完湯後的一碗小拉麵。',
    tips: ['提供時段以館內公告為準。'],
    bookingText: '館內服務',
  },
  {
    id: 'letao', name: 'LeTAO 小樽本店', ja: '小樽洋菓子舗ルタオ 本店', placeId: 'letao', mapQuery: '小樽洋菓子舗ルタオ 本店',
    day: 'DAY 03', when: '12/27 15:30', genre: '甜點・下午茶', icon: 'cake',
    description: '雙層起司蛋糕「ドゥーブルフロマージュ」的本店，2 樓喫茶室有本店限定甜點，頂樓展望室可以眺望小樽街景。',
    tips: ['喫茶最後點餐時間依季節調整。', '南小樽站步行約 7 分鐘。'],
    officialUrl: L.letao, tabelogUrl: L.letaoTabelog, tabelogExact: true, bookingText: '不需訂位',
  },
  {
    id: 'yoshiushi', name: '富良野和牛 よしうし 札幌本店', ja: 'ふらの和牛 よしうし 札幌本店', placeId: 'yoshiushi', mapQuery: 'ふらの和牛よしうし 札幌本店',
    day: 'DAY 03', when: '12/27 20:00', genre: '和牛燒肉割烹', icon: 'meat',
    description: '富良野和牛生產者直營的燒肉割烹，以包廂為主。招牌「焼きすき」與「だししゃぶ」。地鐵すすきの站步行約 2 分鐘。',
    tips: ['尚待確認訂位，不會自動標示為已完成。', '店址：札幌市中央区南4条西2丁目 TOMORU ビル 3F。'],
    officialUrl: L.yoshiushiReserve, tabelogUrl: L.yoshiushiTabelog, tabelogExact: true,
    bookingUrl: L.yoshiushiReserve, booking: 'pending', bookingText: '尚待確認訂位',
  },
  {
    id: 'vessel-breakfast', name: 'Vessel Inn 海鮮早餐', ja: 'ベッセルイン 朝食', placeId: 'vessel', mapQuery: 'ベッセルイン札幌中島公園',
    day: 'DAY 04', when: '12/28 07:30', genre: '飯店早餐', icon: 'sushi',
    description: '以北海道食材為主的早餐，可以自己做海鮮丼。',
    tips: ['是否包含早餐以訂房內容為準。'],
    officialUrl: L.vessel, booking: 'check', bookingText: '需確認訂房內容',
  },
  {
    id: 'hanamaru', name: '根室花丸 JR Tower Stellar Place 店', ja: '回転寿司 根室花まる JRタワーステラプレイス店', placeId: 'hanamaru', mapQuery: '根室花まる JRタワーステラプレイス店',
    day: 'DAY 04', when: '12/28 10:45 取號・11:45 用餐', genre: '迴轉壽司', icon: 'sushi',
    description: '根室起家的人氣迴轉壽司，就在札幌站 Stellar Place 6 樓。冬季的鱈魚白子、帆立、鮭魚卵都很推薦。',
    tips: ['不接受訂位，到店抽號碼牌候位。', '人潮常常很多，取號後可以先去大丸逛。'],
    officialUrl: L.hanamaru, tabelogUrl: L.hanamaruTabelog, tabelogExact: true, bookingText: '現場取號',
  },
]
