export type TZ = 'Asia/Taipei' | 'Asia/Tokyo'

/**
 * 時間性質：
 * - booked   已購票，確定班次時間
 * - ticket   已購票，發車時間與乘車處依電子票券
 * - flight   航班表定時刻（請以航空公司訂位資料為準）
 * - planned  規劃時段（非已訂票班次）
 * - approx   約略時間（依前段交通狀況而定）
 */
export type TimeKind = 'booked' | 'ticket' | 'flight' | 'planned' | 'approx'

/** 預訂狀態：confirmed 已完成預訂；pending 尚待預訂／確認；check 需向店家或飯店確認 */
export type BookingStatus = 'confirmed' | 'pending' | 'check'

export type TravelMode = 'walking' | 'transit' | 'driving'

export type Area = '台灣' | '新千歲' | '札幌' | '定山溪' | '小樽'

export type IllustrationKey =
  | 'snowman'
  | 'snowflake'
  | 'torii'
  | 'onsen'
  | 'train'
  | 'plane'
  | 'tree'
  | 'fox'
  | 'musicbox'
  | 'coffee'
  | 'suitcase'
  | 'mountain'
  | 'bus'
  | 'car'
  | 'ramen'
  | 'sushi'
  | 'bowl'
  | 'bridge'
  | 'shopping'
  | 'hotel'
  | 'canal'
  | 'glass'
  | 'cake'
  | 'meat'
  | 'subway'
  | 'park'
  | 'gift'
  | 'home'

export interface Place {
  id: string
  name: string
  ja: string
  /** 給 Google Maps 搜尋使用的關鍵字（日文名稱＋區域較準確） */
  query: string
  area: Area
  category: 'stay' | 'food' | 'sight' | 'station' | 'shop' | 'airport'
  /** 地圖頁用概略座標；導航一律使用 query 搜尋 */
  lat?: number
  lng?: number
}

export interface Move {
  fromPlace?: string
  toPlace?: string
  /** 顯示用的出發地／目的地文字（沒有地點 id 時使用） */
  fromLabel?: string
  toLabel?: string
  mode: TravelMode | 'flight' | 'none'
  vehicle: string
  duration: string
  steps: string[]
}

export interface ItineraryItem {
  id: string
  date: string // YYYY-MM-DD（該時區的當地日期）
  time: string // HH:mm
  tz: TZ
  timeKind: TimeKind
  title: string
  ja?: string
  icon: IllustrationKey
  placeId?: string
  description: string
  move?: Move
  officialUrl?: string
  tabelogUrl?: string
  /** true = 已驗證的 Tabelog 店家頁；false = Tabelog 搜尋頁 */
  tabelogExact?: boolean
  bookingUrl?: string
  bookingLabel?: string
  booking?: BookingStatus
  notes?: string[]
}

export interface Day {
  id: string
  no: number
  date: string
  weekday: string
  title: string
  subtitle: string
  areas: Area[]
  summary: string
  illustration: IllustrationKey
  /** 整日路線總覽依序經過的地點 id */
  routePlaces: string[]
  notes: string[]
  items: ItineraryItem[]
}
