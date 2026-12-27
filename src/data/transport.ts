import { L } from './links'
import type { TravelMode } from './types'

export interface TransportLeg {
  id: string
  title: string
  ja?: string
  when: string
  status: 'booked' | 'flight' | 'planned' | 'cancel'
  statusText: string
  icon: 'plane' | 'train' | 'bus' | 'subway' | 'car'
  from: string
  board: string
  line: string
  direction: string
  alight: string
  walk: string
  ticket: string
  luggage: string
  backup: string
  nav: { origin: string; destination: string; mode: TravelMode }
  links: { label: string; url: string }[]
}

/** 每段交通說明。日本全程不租車；台灣自駕及 12/27 包車使用 driving。 */
export const transportLegs: TransportLeg[] = [
  {
    id: 'tw-drive-out',
    title: '竹北 → 桃園機場（自行開車）',
    when: '12/25 01:30 出發（台灣時間・規劃）',
    status: 'planned', statusText: '規劃時段', icon: 'car',
    from: '竹北住家',
    board: '自行開車',
    line: '國道 1 號北上',
    direction: '往桃園機場',
    alight: '依航空公司航廈前往對應停車場（以電子機票為準）',
    walk: '停車場有接駁或步行至出境大廳',
    ticket: '機場停車請先確認（待辦清單）',
    luggage: '行李放後車廂',
    backup: '深夜路況通常順暢；若起霧或施工，提早 30 分鐘出發',
    nav: { origin: '新竹縣竹北市', destination: '桃園國際機場', mode: 'driving' },
    links: [{ label: '桃園機場', url: L.tpe }],
  },
  {
    id: 'flight-out',
    title: '泰國亞洲航空 FD242 桃園 → 新千歲',
    when: '12/25 05:55（台灣）→ 10:40（日本）',
    status: 'booked', statusText: '已確認航班', icon: 'plane',
    from: '桃園國際機場',
    board: 'AirAsia 報到櫃檯（航廈以電子機票為準）',
    line: 'FD242',
    direction: '往新千歲機場',
    alight: '新千歲機場 國際線航廈',
    walk: '入境後依「JR 鉄道」指標前往國內線航廈地下 1 樓',
    ticket: '於 AirAsia 官網或 App 管理訂位、線上報到',
    luggage: '托運額度以訂位內容為準；行動電源只能隨身',
    backup: '航班異動以航空公司通知為準，留意 Email 與 App 推播',
    nav: { origin: '桃園國際機場', destination: '新千歳空港 国際線ターミナルビル', mode: 'transit' },
    links: [{ label: 'AirAsia', url: L.airasia }, { label: '新千歲機場', url: L.cts }],
  },
  {
    id: 'jr-cts-sapporo',
    title: 'JR 快速 Airport 新千歲機場 → 札幌',
    ja: '快速エアポート',
    when: '12/25 約 12:00（規劃）',
    status: 'planned', statusText: '規劃時段・搭最近一班', icon: 'train',
    from: '新千歲機場 國際線航廈',
    board: '國內線航廈地下 1 樓 JR 新千歲機場站',
    line: 'JR 千歲線 快速 Airport',
    direction: '往札幌・小樽方向',
    alight: '札幌站',
    walk: '出剪票口即為札幌站，Stellar Place、大丸都在站內相連',
    ticket: '售票機購票或使用 IC 卡（Kitaca／Suica 等）；指定席 u シート的線上預訂方式以 JR 官網公告為準',
    luggage: '大型行李放車廂行李區或腳邊，不擋走道',
    backup: '大雪停駛時查看 JR 運行情報，改搭機場聯絡巴士（北都交通・中央巴士）前往札幌',
    nav: { origin: '新千歳空港駅', destination: 'JR札幌駅', mode: 'transit' },
    links: [{ label: 'JR 機場快速', url: L.jrAirport }, { label: '列車運行情報', url: L.jrOperation }, { label: 'えきねっと', url: L.ekinet }],
  },
  {
    id: 'kappa-out',
    title: '河童 Liner 札幌 → 定山溪（去程）',
    ja: 'かっぱライナー号',
    when: '12/25 14:30（已購票・大人 2 位）',
    status: 'booked', statusText: '已確認・依電子票券', icon: 'bus',
    from: '札幌站',
    board: '札幌站前乘車處（官網標示 27 號乘車處；以電子票券為準）',
    line: 'じょうてつバス 河童 Liner（全車預約制）',
    direction: '往定山溪・豐平峽溫泉方向',
    alight: '定山渓温泉東2（車票指定的下車站）',
    walk: '下車後步行約 5 分鐘到悠樂草庵',
    ticket: 'QUICK TRIP 電子車票：開啟網站 → 已購買 → 選擇當日票券 → 上車時向司機出示並依指示驗票',
    luggage: '依司機指示放置；行李多時提早到乘車處',
    backup: '大雪延誤時聯絡巴士公司；若停駛，可改搭一般じょうてつバス往定山溪溫泉',
    nav: { origin: '札幌駅前 じょうてつバス かっぱライナー号 乗り場', destination: '定山渓温泉東2丁目 バス停', mode: 'transit' },
    links: [{ label: '開啟電子車票', url: L.kappaTicket }, { label: '河童 Liner 官方資訊', url: L.kappaInfo }],
  },
  {
    id: 'charter',
    title: '包車 悠樂草庵 → 札幌（已確認）',
    when: '12/27 11:00–18:20',
    status: 'booked', statusText: '已確認', icon: 'car',
    from: '定山溪 悠樂草庵（11:00 退房後司機接送）',
    board: '飯店門口',
    line: '包車（兩人＋住宿行李）',
    direction: '美鈴咖啡（彈性）→ 蟹鮨加藤 → 北海道神宮 → 白色戀人公園 → 東急百貨／Bic Camera → Vessel Inn → よしうし',
    alight: 'ふらの和牛 よしうし（約 18:20，結束包車）',
    walk: '各站由司機在門口接送',
    ticket: '已確認。2 人、攜帶住宿行李、11:00–18:20、最後在よしうし下車；午餐 13:00–15:00 司機等候',
    luggage: '行李全程放在車上，18:00 在 Vessel Inn 卸下',
    backup: '冬季積雪或塞車時優先保留兩間訂位餐廳、紀念鐵盒與入住；咖啡及 Bic Camera 彈性調整，鐵盒抵達即下單（最晚受理 17:30，繁忙時提早）',
    nav: { origin: '定山渓 ゆらく草庵', destination: 'ふらの和牛よしうし 札幌本店', mode: 'driving' },
    links: [{ label: '蟹鮨 加藤', url: L.kaniKato }, { label: '白色戀人公園', url: L.shiroiKoibito }],
  },
  {
    id: 'subway-jr-otaru',
    title: '地鐵＋JR 中島公園 → 小樽',
    when: '12/28 約 08:30–09:30（規劃，依實際班次）',
    status: 'planned', statusText: '規劃時段', icon: 'train',
    from: 'Vessel Inn（退房後帶行李）',
    board: '地鐵中島公園站 → JR 札幌站',
    line: '札幌市營地下鐵南北線 → JR 函館本線',
    direction: '南北線往麻生方向；JR 往小樽方向',
    alight: 'JR 小樽站',
    walk: '先把行李放進小樽站投幣置物櫃，再步行約 10 分鐘到運河',
    ticket: '售票機購票或 IC 卡，不需事先預約',
    luggage: '建議放小樽站置物櫃（大型櫃數量需現場確認）；客滿時改放札幌站置物櫃',
    backup: '電車延誤時查看 JR 運行情報；小樽景點可縮短，不能影響 11:30 午餐',
    nav: { origin: '中島公園駅 札幌市営地下鉄', destination: 'JR小樽駅', mode: 'transit' },
    links: [{ label: '札幌市營地下鐵', url: L.subway }, { label: 'JR 北海道', url: L.jr }],
  },
  {
    id: 'jr-otaru-cts',
    title: 'JR 小樽 → 新千歲機場',
    when: '12/28 約 13:15 出發（實際班次待確認）',
    status: 'planned', statusText: '待確認實際班次', icon: 'train',
    from: 'おたる政寿司 ぜん庵（13:00 用餐結束，計程車約 3–4 分鐘到小樽站）',
    board: 'JR 小樽站',
    line: 'JR 快速 Airport（部分班次小樽直通新千歲機場；否則在札幌轉乘）',
    direction: '往新千歲機場方向',
    alight: '新千歲機場站（國內線航廈地下 1 樓）',
    walk: '沿連通道步行約 10 分鐘到國際線航廈',
    ticket: '售票機購票或 IC 卡；指定席 u シート的線上預訂方式以 JR 官網為準',
    luggage: '從小樽站置物櫃取出行李後上車；若行李放在札幌站，要在札幌下車取件再轉快速 Airport（較緊）',
    backup: '目標 15:15 前到國際線航廈。JR 停駛或大幅延誤時，立即改搭計程車或包車直送機場，不要等',
    nav: { origin: 'JR小樽駅', destination: '新千歳空港 国際線ターミナルビル', mode: 'transit' },
    links: [{ label: 'JR 機場快速', url: L.jrAirport }, { label: '列車運行情報', url: L.jrOperation }],
  },
  {
    id: 'flight-back',
    title: '酷航 TR893 新千歲 → 桃園',
    when: '12/28 18:15（日本）→ 22:05（台灣）',
    status: 'booked', statusText: '已確認航班', icon: 'plane',
    from: '新千歲機場 國際線航廈',
    board: 'Scoot 報到櫃檯',
    line: 'TR893',
    direction: '往桃園',
    alight: '桃園國際機場',
    walk: '入境、領行李後前往停車場',
    ticket: '於 Scoot 官網管理訂位、線上報到',
    luggage: '托運額度以訂位內容為準；液體伴手禮放托運',
    backup: '航班異動以航空公司通知為準',
    nav: { origin: '新千歳空港 国際線ターミナルビル', destination: '桃園國際機場', mode: 'transit' },
    links: [{ label: 'Scoot', url: L.scoot }],
  },
  {
    id: 'tw-drive-back',
    title: '桃園機場 → 竹北（自行開車）',
    when: '12/28 約 23:15（台灣時間・規劃）',
    status: 'planned', statusText: '規劃時段', icon: 'car',
    from: '桃園機場停車場',
    board: '自行開車',
    line: '國道 1 號南下',
    direction: '往竹北',
    alight: '竹北住家，約 12/29 00:15 抵達',
    walk: '—',
    ticket: '停車費於出場時結清',
    luggage: '行李放後車廂',
    backup: '疲勞時先在機場休息再出發',
    nav: { origin: '桃園國際機場', destination: '新竹縣竹北市', mode: 'driving' },
    links: [{ label: '桃園機場', url: L.tpe }],
  },
]

export const kappaGuide = {
  steps: ['開啟 QUICK TRIP 網站', '點選「已購買」', '選擇當日的票券', '上車時向司機出示，依指示驗票'],
  rules: [
    '不得提前啟用票券，請在上車時才依司機指示操作。',
    '截圖不能當成保證有效的電子車票，請開啟網頁上的票券畫面。',
    '乘車站牌及發車時間以實際購買的票券為準。',
    '只能在訂票時選擇的站牌上車。',
  ],
}
