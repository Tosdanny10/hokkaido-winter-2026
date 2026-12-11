# Ting & Pai 北海道冬旅｜OUR WINTER JOURNEY — HOKKAIDO 2026

兩人四天三夜的北海道冬季旅行手帳網站（定山溪、小樽、札幌，2026/12/25–12/28）。
React + TypeScript + Vite + Tailwind CSS，靜態部署於 GitHub Pages，支援 PWA 離線瀏覽。

> 本網站刻意**不包含任何金額、票價、住宿費用、匯率或預算**，也不保存訂房代號、電子票券、機票訂位代號、護照、電話或 Email 等私人資料。票券中心只提供官方入口，請自行登入查看。

## 功能

- 首頁：雪景主視覺、出發倒數（台灣時間 12/25 01:30）、旅行中顯示第幾天、旅程結束顯示「旅程已完成」、四日行程卡片
- 每日行程：垂直時間軸、可展開詳細資訊（移動方式、交通工具、預估時間、步驟、注意事項）、Google Maps 導航、官方網站、Tabelog、訂票入口、完成狀態（本機保存）
- 「現在該去哪裡」：依日本／台灣當地時間顯示目前行程與下一站
- 時間性質標示：已購票・確定班次／已購票・依電子票券／航班表定時刻／規劃時段／約略時間
- 交通與票券：每段交通的搭乘方式、方向、下車站、行李、下雪延誤備案；河童 Liner QUICK TRIP 電子票使用說明；票券中心
- 住宿、美食指南、景點地圖（Leaflet + OpenStreetMap，保留署名）、待辦事項（完成率、分類篩選、重設、localStorage）
- 天氣：Open-Meteo（札幌、定山溪、小樽），超出預報範圍顯示「尚無有效預報」
- 飄雪動畫（Canvas）：右上角開關、手機自動減量、支援 prefers-reduced-motion、分頁隱藏時暫停、全站單一實例、pointer-events: none 且位於內容後方
- PWA：manifest、Service Worker（版本更新自動啟用並清除舊快取）、App Icon、Apple Touch Icon、iOS 加入主畫面

## 開發

```bash
npm install
npm run dev          # 本機開發
npm run check        # 型別檢查 + lint + build + 隱私掃描
npm run preview      # 預覽 build 結果
```

模擬旅行中的時間：在網址加上 `?now=`，例如
`http://localhost:5173/hokkaido-winter-2026/?now=2026-12-27T15:10:00%2B09:00#/itinerary`

## 如何修改每日行程

所有旅遊資料與畫面分離，集中在 `src/data/`：

| 檔案 | 內容 |
| --- | --- |
| `itinerary.ts` | 每日行程（時間、時區、時間性質、地點、移動方式、注意事項） |
| `places.ts` | 地點（中文／日文名稱、Google Maps 搜尋字串、地圖概略座標） |
| `transport.ts` | 每段交通說明、河童 Liner 電子票說明 |
| `hotels.ts` / `restaurants.ts` | 住宿、餐廳 |
| `links.ts` | 官方網站與票券入口 |
| `checklist.ts` | 待辦事項與初始完成狀態 |

行程項目範例：

```ts
{
  id: 'd3-12', date: '2026-12-27', time: '15:00', tz: 'Asia/Tokyo',
  timeKind: 'planned',            // booked | ticket | flight | planned | approx
  title: '小樽音樂盒堂 本館', ja: '小樽オルゴール堂 本館', icon: 'musicbox', placeId: 'orgel',
  description: '…',
  move: { fromPlace: 'minami-otaru', toPlace: 'orgel', mode: 'walking', vehicle: '步行', duration: '約 7 分鐘', steps: ['…'] },
}
```

- `tz`：台灣段用 `Asia/Taipei`，日本段用 `Asia/Tokyo`
- `timeKind`：只有真的已購票的班次才用 `booked`／`ticket`；預定安排一律用 `planned`
- `booking`：`confirmed`（已預訂）／`pending`（尚待訂位）／`check`（需確認），不要把未訂位的餐廳設為 `confirmed`
- Google Maps 導航的 `mode` 依實際交通：`walking`、`transit`；`driving` 只用於台灣往返機場

修改後執行 `npm run check`，推送到 `main` 會自動部署。Service Worker 會在新版本上線後自動更新，不會讀到舊行程。

## 部署（GitHub Pages）

`.github/workflows/deploy.yml` 會在推送到 `main` 時執行：`npm ci` → 型別檢查 → lint → build → 隱私掃描 → 部署。
Repository 的 **Settings → Pages → Source** 需設為 **GitHub Actions**。`BASE_PATH` 會自動設為 `/<repo 名稱>/`。

## 加入 iPhone 主畫面

1. 用 Safari 開啟網站
2. 點「分享」→「加入主畫面」→「新增」
3. 從主畫面圖示開啟即為全螢幕 App 模式；有網路時開啟一次後，行程、住宿與交通說明即可離線瀏覽

電子車票、航空公司、訂房網站、Google Maps、天氣與地圖圖磚需要網路，無法離線使用。

## 資料來源與授權

- 插圖與 App Icon：本專案原創 SVG
- 圖示：[Lucide](https://lucide.dev/)（ISC）
- 字型：Nunito、Zen Maru Gothic（SIL OFL，經 Fontsource 自行託管）；中文使用系統字型 Microsoft JhengHei／Yuanti／PingFang TC
- 地圖：© OpenStreetMap contributors（ODbL），Leaflet
- 天氣：[Open-Meteo.com](https://open-meteo.com/)（CC BY 4.0）
- 行程中的店家與交通資訊於 2026/12 參考各官方網站整理，實際營業時間、班次與乘車處以官方及已購票券為準。
