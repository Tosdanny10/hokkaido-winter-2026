import { L } from './links'

export interface Hotel {
  id: string
  placeId: string
  name: string
  ja: string
  nights: string
  area: string
  address: string
  access: string[]
  features: string[]
  notes: string[]
  url: string
  status: 'confirmed'
}

/** 住宿資訊（不含任何房價、訂房代號或個人資料） */
export const hotels: Hotel[] = [
  {
    id: 'yurakusoan',
    placeId: 'yurakusoan',
    name: '定山溪 悠樂草庵',
    ja: '定山渓 ゆらく草庵',
    nights: '12/25（五）、12/26（六）兩晚',
    area: '札幌市南區 定山溪溫泉',
    address: '北海道札幌市南区定山渓温泉東3丁目228-1',
    access: [
      '河童 Liner（需預約）在「定山渓神社前」下車，步行約 5 分鐘（依飯店官網）。',
      '一般じょうてつバス往定山溪溫泉也可抵達，車程較長。',
    ],
    features: ['客房私人天然溫泉', '飯店會席料理', '私人露天湯屋', '宵夜拉麵'],
    notes: [
      '兩晚房型不同：12/26 早上請飯店協助寄放行李並轉送到第二晚房間。',
      '入住、退房時間以訂房確認內容為準。',
      '兩晚早餐與晚餐是否包含、用餐時間，入住時與櫃檯確認。',
      '12/27 退房後可寄放行李，11:25 回來領取再去搭 11:45 河童 Liner。',
    ],
    url: L.yurakusoan,
    status: 'confirmed',
  },
  {
    id: 'vessel',
    placeId: 'vessel',
    name: 'Vessel Inn 札幌中島公園',
    ja: 'ベッセルイン札幌中島公園',
    nights: '12/27（日）一晚',
    area: '札幌市中央區 中島公園',
    address: '北海道札幌市中央区南9条西4丁目1-2',
    access: [
      '地鐵南北線「中島公園」站步行約 1 分鐘（依飯店官網）。',
      '從札幌站：南北線往真駒內方向，中島公園站下車。',
      '到薄野：南北線往麻生方向 1 站，或步行約 15 分鐘。',
    ],
    features: ['全館禁菸', '北海道食材早餐（含海鮮）', '鄰近中島公園'],
    notes: [
      '海鮮早餐是否包含以訂房內容為準。',
      '12/27 若札幌站置物櫃客滿，可先搭計程車來飯店寄放行李（請先確認飯店可提前寄放）。',
      '入住、退房時間以訂房確認內容為準。',
    ],
    url: L.vessel,
    status: 'confirmed',
  },
]
