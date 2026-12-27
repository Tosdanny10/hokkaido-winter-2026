import type { BookingStatus } from './types'

export interface BookingEntry {
  id: string
  label: string
  detail: string
  status: BookingStatus
  /** 對應行程項目，點擊可跳到該天 */
  dayId?: string
}

/**
 * 餐廳及交通預訂進度。
 * 內容依確認信與使用者提供資料整理；不含訂位編號、姓名、聯絡方式、金額與訂單管理連結。
 */
export const bookings: BookingEntry[] = [
  { id: 'flight-out', label: '去程航班', detail: '12/25 泰國亞洲航空 FD242　桃園 05:55 → 新千歲 10:40', status: 'confirmed', dayId: 'day-1' },
  { id: 'flight-back', label: '回程航班', detail: '12/28 酷航 TR893　新千歲 18:15 → 桃園 22:05', status: 'confirmed', dayId: 'day-4' },
  { id: 'soan', label: '定山溪 悠樂草庵', detail: '12/25–12/27 連住兩晚', status: 'confirmed', dayId: 'day-1' },
  { id: 'vessel', label: 'Vessel Inn 札幌中島公園', detail: '12/27–12/28 一晚', status: 'confirmed', dayId: 'day-3' },
  { id: 'kappa-out', label: '河童 Liner 去程', detail: '12/25 14:30　札幌站 → 定山渓温泉東2　大人 2 位', status: 'confirmed', dayId: 'day-1' },
  { id: 'curry', label: '秘密のカレー部屋', detail: '12/26 12:00　2 位　11:55 前到集合地點', status: 'confirmed', dayId: 'day-2' },
  { id: 'kani', label: '蟹鮨 加藤 札幌', detail: '12/27 13:00　2 位　餐桌座位', status: 'confirmed', dayId: 'day-3' },
  { id: 'yoshiushi', label: '富良野和牛 よしうし', detail: '12/27 18:30　2 位　只訂座位', status: 'confirmed', dayId: 'day-3' },
  { id: 'charter', label: '12/27 包車', detail: '11:00–18:20　悠樂草庵 → 札幌各站 → よしうし', status: 'confirmed', dayId: 'day-3' },
  { id: 'zenan', label: '小樽政壽司 ぜん庵', detail: '12/28 11:30　2 位　靠窗座位', status: 'confirmed', dayId: 'day-4' },

  { id: 'soan-meals', label: '悠樂草庵 早餐及晚餐', detail: '已寄信詢問，等待飯店回覆', status: 'pending', dayId: 'day-1' },
  { id: 'vessel-breakfast', label: '12/28 Vessel Inn 早餐', detail: '入住時於 1 樓櫃檯購買早餐券', status: 'pending', dayId: 'day-4' },
  { id: 'luggage', label: '回程行李寄放方案', detail: '建議小樽站置物櫃，備案札幌站', status: 'pending', dayId: 'day-4' },
  { id: 'otaru-train', label: '小樽 → 新千歲機場 列車', detail: '實際班次待確認（目標 15:15 前到機場）', status: 'pending', dayId: 'day-4' },

  { id: 'seicomart', label: 'Seicomart 午餐', detail: '12/25 Hot Chef 豬排丼', status: 'free', dayId: 'day-1' },
  { id: 'fruit-d1', label: '草莓與海膽採買', detail: '12/25 大丸札幌店 B1（海膽視當天有無）', status: 'free', dayId: 'day-1' },
  { id: 'fruit', label: '水果採買', detail: '12/27 東急百貨 B1 澤光青果（與 Bic Camera 同棟）', status: 'free', dayId: 'day-3' },
]

export const BOOKING_GROUPS: { status: BookingStatus; title: string }[] = [
  { status: 'confirmed', title: '已確認' },
  { status: 'pending', title: '待確認' },
  { status: 'cancel', title: '待取消' },
  { status: 'free', title: '不需預約' },
]
