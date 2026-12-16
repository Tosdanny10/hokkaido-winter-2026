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
    nights: '12/25（五）– 12/27（日）連住兩晚',
    area: '札幌市南區 定山溪溫泉',
    address: '北海道札幌市南区定山渓温泉東3丁目228-1',
    access: [
      '河童 Liner（需預約）：車票指定在「定山渓温泉東2」下車，步行約 5 分鐘。',
      '12/27 退房後：包車在飯店接送（尚未預訂）；備案為 11:45 河童 Liner，自「定山渓温泉東2」上車。',
    ],
    features: ['全客室天然溫泉風呂', '大浴場露天風呂', '私人露天湯屋', '宵夜拉麵'],
    notes: [
      '標準入住 15:00 起、退房 11:00（依訂房平台資訊）；12/27 維持 11:00 退房出發。',
      '兩晚是分開的兩筆訂房，入住時確認第二晚是否需要換房。',
      '已寄信詢問兩晚早晚餐是否包含或能否加購，尚待飯店回覆。',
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
      '12/27：包車約 17:50 送達入住。',
      '12/28：中島公園站搭南北線往麻生方向到さっぽろ站，轉 JR 往小樽。',
    ],
    features: ['北海道食材早餐（需另購早餐券）', '鄰近中島公園', '狸小路、薄野步行可達'],
    notes: [
      '飯店回信：目前訂房不含早餐，早餐券可在入住時或住宿期間到 1 樓櫃檯購買；早餐 6:00–9:30（最後入場），7:00 左右開始人多。',
      '飯店回信：入住前的行李寄放僅限當天，憑號碼牌在 1 樓櫃檯寄放。',
      '12/28 08:00–08:30 退房，行李帶往小樽，不再回飯店。',
    ],
    url: L.vessel,
    status: 'confirmed',
  },
]
