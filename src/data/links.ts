/**
 * 官方網站與票券入口。
 * verified：開發時已實際讀取網頁內容確認（2026/12）。
 * 只放官方入口，票券與訂單一律由使用者自行登入查看，網站不保存任何訂單資訊。
 */
export interface LinkItem {
  id: string
  label: string
  ja?: string
  url: string
  note?: string
  /** 需要登入或線上操作，離線時無法使用 */
  online?: boolean
}

export interface LinkGroup {
  id: string
  title: string
  icon: 'ticket' | 'hotel' | 'food' | 'sight' | 'info'
  items: LinkItem[]
}

export const L = {
  kappaTicket: 'https://jotetsu.quicktrip.jp/buy',
  kappaInfo: 'https://www.jotetsu.co.jp/bus/kappa_liner/',
  trip: 'https://tw.trip.com/',
  airasia: 'https://www.airasia.com/',
  scoot: 'https://www.flyscoot.com/',
  jr: 'https://www.jrhokkaido.co.jp/',
  jrAirport: 'https://www.jrhokkaido.co.jp/airport/',
  jrOperation: 'https://www3.jrhokkaido.co.jp/webunkou/',
  ekinet: 'https://www.eki-net.com/',
  subway: 'https://www.city.sapporo.jp/st/',
  tpe: 'https://www.taoyuan-airport.com/',
  cts: 'https://www.hokkaido-airports.com/ja/new-chitose/',
  yurakusoan: 'https://dormy-hotels.com/resort/hotels/yurakusoan/',
  vessel: 'https://www.vessel-hotel.jp/inn/sapporo/',
  seicomart: 'https://www.seicomart.co.jp/',
  matsuya: 'https://www.matsuyafoods.co.jp/matsuya/',
  yoshinoya: 'https://www.yoshinoya.com/',
  yoshiushiReserve: 'https://www.tablecheck.com/ja/shops/yosiusi-sapporo/reserve',
  yoshiushiTabelog: 'https://tabelog.com/tw/hokkaido/A0101/A010103/1055460/',
  amenohiTabelog: 'https://tabelog.com/hokkaido/A0101/A010305/1059444/',
  seicomartStore: 'https://store.seicomart.co.jp/',
  hotchef: 'https://www.seicomart.co.jp/instore/hotchef.html',
  secretCurry: 'https://select-type.com/rsv/?id=DpOxoIedSbk',
  kaniKato: 'https://sushikato.jp/sapporo/',
  kaniKatoTablecheck: 'https://www.tablecheck.com/ja/sushi-kato-sapporo',
  jingu: 'https://www.hokkaidojingu.or.jp/',
  shiroiKoibito: 'https://www.shiroikoibitopark.jp/',
  shiroiTin: 'https://www.shiroikoibitopark.jp/shop/mement-tudor/',
  misuzu: 'https://www.sapporo-chikagai.jp/shop/single/159',
  bicSapporo: 'https://www.biccamera.com/bc/i/shop/shoplist/shop132.jsp',
  tokyuFruit: 'https://www.tokyu-dept.co.jp/sapporo/shop/detail.html?shopcode=B1SAWAMITSUSEIKA',
  zenanReserve: 'https://www.tablecheck.com/ja/shops/masazushi-zenan/reserve',
  tabelog: 'https://tabelog.com/',
  jozankei: 'https://jozankei.jp/',
  otaru: 'https://otaru.gr.jp/',
  orgel: 'https://www.otaru-orgel.co.jp/',
  kitaichi: 'https://kitaichiglass.co.jp/',
  sakaimachi: 'https://otaru-sakaimachi.com/',
  nakajima: 'https://www.sapporo-park.or.jp/nakajima/',
  tanukikoji: 'https://tanukikoji.or.jp/',
  daimaru: 'https://www.daimaru.co.jp/sapporo/',
  vjw: 'https://www.vjw.digital.go.jp/',
  jma: 'https://www.jma.go.jp/bosai/',
  gmaps: 'https://www.google.com/maps/',
} as const

export const linkGroups: LinkGroup[] = [
  {
    id: 'transport',
    title: '交通與票券',
    icon: 'ticket',
    items: [
      { id: 'kappa-ticket', label: '河童 Liner 電子車票（QUICK TRIP）', ja: 'かっぱライナー号 QUICK TRIP', url: L.kappaTicket, note: '登入後於「已購買」查看當日票券', online: true },
      { id: 'kappa-info', label: '河童 Liner 官方資訊', ja: 'じょうてつバス かっぱライナー号', url: L.kappaInfo, note: '乘車處、停靠站與注意事項' },
      { id: 'trip', label: 'Trip.com 訂單', url: L.trip, note: '登入後查看訂單', online: true },
      { id: 'airasia', label: '泰國亞洲航空 AirAsia（去程 FD242）', url: L.airasia, note: '管理訂位、線上報到', online: true },
      { id: 'scoot', label: 'Scoot 酷航（回程 TR893）', url: L.scoot, note: '管理訂位、線上報到', online: true },
      { id: 'jr', label: 'JR 北海道', url: L.jr },
      { id: 'jr-airport', label: 'JR 機場快速 Airport', ja: '快速エアポート', url: L.jrAirport },
      { id: 'jr-op', label: 'JR 北海道 列車運行情報', ja: '列車運行情報', url: L.jrOperation, note: '下雪時出發前必看' },
      { id: 'ekinet', label: 'えきねっと 指定席購票', url: L.ekinet, online: true },
      { id: 'subway', label: '札幌市營地下鐵', url: L.subway },
      { id: 'tpe', label: '桃園國際機場', url: L.tpe },
      { id: 'cts', label: '新千歲機場', ja: '新千歳空港', url: L.cts },
    ],
  },
  {
    id: 'hotels',
    title: '住宿',
    icon: 'hotel',
    items: [
      { id: 'yurakusoan', label: '定山溪 悠樂草庵', ja: '定山渓 ゆらく草庵', url: L.yurakusoan },
      { id: 'vessel', label: 'Vessel Inn 札幌中島公園', ja: 'ベッセルイン札幌中島公園', url: L.vessel },
    ],
  },
  {
    id: 'food',
    title: '餐廳',
    icon: 'food',
    items: [
      { id: 'secret-curry', label: '秘密のカレー部屋 預約頁（select-type）', url: L.secretCurry, note: '店家公開預約頁', online: true },
      { id: 'kani-kato', label: '蟹鮨 加藤 札幌 官方網站', url: L.kaniKato },
      { id: 'kani-kato-tc', label: '蟹鮨 加藤 札幌（TableCheck）', url: L.kaniKatoTablecheck, online: true },
      { id: 'yoshiushi', label: '富良野和牛 よしうし 訂位（TableCheck）', url: L.yoshiushiReserve, online: true },
      { id: 'yoshiushi-tabelog', label: 'よしうし 札幌本店（Tabelog）', url: L.yoshiushiTabelog },
      { id: 'zenan', label: 'おたる政寿司 ぜん庵 訂位（TableCheck）', url: L.zenanReserve, online: true },
      { id: 'seicomart', label: 'Seicomart', ja: 'セイコーマート', url: L.seicomart },
      { id: 'seicomart-store', label: 'Seicomart 店舖搜尋', url: L.seicomartStore, note: '找札幌站附近的 Hot Chef 店' },
      { id: 'hotchef', label: 'Seicomart Hot Chef 介紹', ja: 'ホットシェフ', url: L.hotchef },
      { id: 'tabelog', label: 'Tabelog 食べログ', url: L.tabelog },
    ],
  },
  {
    id: 'sights',
    title: '景點與購物',
    icon: 'sight',
    items: [
      { id: 'jozankei', label: '定山溪觀光協會', url: L.jozankei },
      { id: 'jingu', label: '北海道神宮', url: L.jingu },
      { id: 'shiroi', label: '白色戀人公園', ja: '白い恋人パーク', url: L.shiroiKoibito, note: '年末年始營業時間請看官網公告' },
      { id: 'shiroi-tin', label: '白色戀人紀念鐵盒 MEMENTO', url: L.shiroiTin, note: '最後受理 17:30；繁忙時提早截止' },
      { id: 'misuzu', label: '美鈴咖啡 POLE TOWN', url: L.misuzu },
      { id: 'bic-sapporo', label: 'Bic Camera 札幌店', url: L.bicSapporo },
      { id: 'tokyu-fruit', label: '東急百貨 B1 澤光青果', url: L.tokyuFruit },
      { id: 'otaru', label: '小樽觀光協會', url: L.otaru },
      { id: 'orgel', label: '小樽音樂盒堂', url: L.orgel },
      { id: 'kitaichi', label: '北一硝子', url: L.kitaichi },
      { id: 'sakaimachi', label: '堺町通商店街', url: L.sakaimachi },
      { id: 'nakajima', label: '中島公園', url: L.nakajima },
      { id: 'tanukikoji', label: '狸小路', url: L.tanukikoji },
      { id: 'daimaru', label: '大丸札幌', url: L.daimaru },

    ],
  },
  {
    id: 'info',
    title: '其他',
    icon: 'info',
    items: [
      { id: 'vjw', label: 'Visit Japan Web', url: L.vjw, online: true },
      { id: 'jma', label: '日本氣象廳', ja: '気象庁', url: L.jma },
      { id: 'gmaps', label: 'Google Maps', url: L.gmaps },
    ],
  },
]
