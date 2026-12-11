export type ChecklistCategory = '住宿' | '交通' | '餐廳' | '證件與保險' | '行前準備'

export interface ChecklistItem {
  id: string
  label: string
  category: ChecklistCategory
  /** 初始狀態：只有實際已完成的項目為 true，其餘一律 false，不自動認定完成 */
  defaultDone: boolean
  note?: string
}

export const checklistCategories: ChecklistCategory[] = ['住宿', '交通', '餐廳', '證件與保險', '行前準備']

export const checklist: ChecklistItem[] = [
  { id: 'soan-night1', label: '悠樂草庵第一晚訂房', category: '住宿', defaultDone: true },
  { id: 'soan-night2', label: '悠樂草庵第二晚訂房', category: '住宿', defaultDone: true },
  { id: 'vessel', label: 'Vessel Inn 訂房', category: '住宿', defaultDone: true },
  { id: 'kappa-out', label: '河童巴士去程', category: '交通', defaultDone: true, note: '14:30 目標班次，依已購電子票券' },
  { id: 'kappa-back', label: '河童巴士回程 11:45 班次', category: '交通', defaultDone: true },

  { id: 'flights', label: '確認去回程機票', category: '交通', defaultDone: false, note: 'FD242 / TR893' },
  { id: 'baggage', label: '確認托運行李額度', category: '交通', defaultDone: false },
  { id: 'parking', label: '桃園機場停車', category: '交通', defaultDone: false },
  { id: 'yoshiushi', label: '富良野和牛晚餐訂位', category: '餐廳', defaultDone: false, note: '12/27 20:00' },
  { id: 'soan-room-move', label: '草庵換房及行李轉送', category: '住宿', defaultDone: false },
  { id: 'soan-meals', label: '草庵兩晚早餐及晚餐', category: '餐廳', defaultDone: false },
  { id: 'vessel-breakfast', label: 'Vessel Inn 海鮮早餐', category: '餐廳', defaultDone: false },
  { id: 'vessel-luggage', label: 'Vessel Inn 行李寄放', category: '住宿', defaultDone: false, note: '12/27 置物櫃客滿時的備案' },
  { id: 'vjw', label: 'Visit Japan Web', category: '證件與保險', defaultDone: false },
  { id: 'esim', label: 'eSIM', category: '行前準備', defaultDone: false },
  { id: 'insurance', label: '旅平險及旅遊不便險', category: '證件與保險', defaultDone: false },
  { id: 'passport', label: '護照', category: '證件與保險', defaultDone: false, note: '確認效期' },
  { id: 'winter-gear', label: '雪地保暖裝備', category: '行前準備', defaultDone: false, note: '防滑雪靴、手套、毛帽、發熱衣' },
]
