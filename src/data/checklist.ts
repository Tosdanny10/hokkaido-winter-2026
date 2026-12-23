export type ChecklistCategory = '交通' | '住宿' | '餐廳' | '證件與保險' | '行前準備'

export interface ChecklistItem {
  id: string
  label: string
  category: ChecklistCategory
  /** 初始狀態：只有實際已完成的項目為 true，其餘一律 false，不自動認定完成 */
  defaultDone: boolean
  note?: string
}

export const checklistCategories: ChecklistCategory[] = ['交通', '住宿', '餐廳', '證件與保險', '行前準備']

export const checklist: ChecklistItem[] = [
  // 已確認
  { id: 'v2-flight-out', label: '去程航班 FD242', category: '交通', defaultDone: true, note: '12/25 桃園 05:55 → 新千歲 10:40' },
  { id: 'v2-flight-back', label: '回程航班 TR893', category: '交通', defaultDone: true, note: '12/28 新千歲 18:15 → 桃園 22:05' },
  { id: 'v2-kappa-out', label: '河童 Liner 12/25 14:30', category: '交通', defaultDone: true },
  { id: 'v2-soan', label: '悠樂草庵兩晚住宿', category: '住宿', defaultDone: true },
  { id: 'v2-vessel', label: 'Vessel Inn 住宿', category: '住宿', defaultDone: true },
  { id: 'v2-curry', label: '秘密のカレー部屋 訂位', category: '餐廳', defaultDone: true, note: '12/26 12:00，11:55 前到集合地點' },
  { id: 'v2-kani', label: '蟹鮨加藤 訂位', category: '餐廳', defaultDone: true, note: '12/27 13:00' },
  { id: 'v2-yoshiushi', label: '富良野和牛 よしうし 訂位', category: '餐廳', defaultDone: true, note: '12/27 18:30' },
  { id: 'v2-zenan', label: '小樽政壽司 ぜん庵 訂位', category: '餐廳', defaultDone: true, note: '12/28 11:30' },

  // 待確認
  { id: 'v2-charter', label: '預約 12/27 包車', category: '交通', defaultDone: true, note: '11:00–19:00，兩人＋行李' },
  { id: 'v2-kappa-cancel', label: '取消 12/27 11:45 河童 Liner', category: '交通', defaultDone: true, note: '已取消並退款' },
  { id: 'v2-otaru-train', label: '查好小樽 → 新千歲機場的實際列車', category: '交通', defaultDone: false, note: '目標 15:15 前到國際線' },
  { id: 'v2-luggage', label: '決定 12/28 行李寄放方案', category: '交通', defaultDone: false, note: '小樽站置物櫃／札幌站備案' },
  { id: 'v2-baggage', label: '確認托運行李額度', category: '交通', defaultDone: false },
  { id: 'v2-parking', label: '桃園機場停車', category: '交通', defaultDone: false },
  { id: 'v2-soan-meals', label: '悠樂草庵早餐及晚餐安排', category: '住宿', defaultDone: false, note: '已寄信，等待回覆' },
  { id: 'v2-vessel-breakfast', label: '入住時購買 Vessel Inn 早餐券', category: '住宿', defaultDone: false },
  { id: 'v2-seicomart', label: '找好札幌站附近有 Hot Chef 的 Seicomart', category: '餐廳', defaultDone: false },
  { id: 'v2-d1-fruit', label: '12/25 大丸 B1 買草莓（海膽看有無）', category: '餐廳', defaultDone: false, note: '13:50 前結帳' },
  { id: 'v2-fruit', label: '確認九州屋櫃位與備選大丸 B1', category: '餐廳', defaultDone: false },
  { id: 'v2-tin-photo', label: '選好白色戀人原創罐要用的照片', category: '行前準備', defaultDone: false, note: '亮度調暗一點；不能用角色、名人、商標' },
  { id: 'v2-vjw', label: 'Visit Japan Web', category: '證件與保險', defaultDone: false },
  { id: 'v2-insurance', label: '旅平險及旅遊不便險', category: '證件與保險', defaultDone: false },
  { id: 'v2-passport', label: '護照', category: '證件與保險', defaultDone: false, note: '確認效期' },
  { id: 'v2-esim', label: 'eSIM', category: '行前準備', defaultDone: false },
  { id: 'v2-winter-gear', label: '雪地保暖裝備', category: '行前準備', defaultDone: false, note: '防滑雪靴、手套、毛帽、發熱衣' },
]
