import { lazy, Suspense, useEffect } from 'react'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Layout } from './components/Layout'
import { SnowCanvas } from './components/SnowCanvas'
import { useHashRoute } from './hooks/useHashRoute'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useNow } from './hooks/useNow'
import { Checklist } from './pages/Checklist'
import { Food } from './pages/Food'
import { Guide } from './pages/Guide'
import { Home } from './pages/Home'
import { Hotels } from './pages/Hotels'
import { Itinerary } from './pages/Itinerary'
import { Transport } from './pages/Transport'

// 地圖頁才載入 Leaflet
const MapPage = lazy(() => import('./pages/MapPage').then((m) => ({ default: m.MapPage })))

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const TITLES: Record<string, string> = {
  home: 'Ting & Pai 北海道冬旅',
  itinerary: '每日行程',
  transport: '交通與票券',
  hotels: '住宿',
  food: '美食指南',
  map: '景點地圖',
  checklist: '待辦事項',
  guide: '旅遊資訊',
}

export default function App() {
  const route = useHashRoute()
  const now = useNow(30_000)
  // 預設開啟；系統設定「減少動態效果」時預設關閉
  const [snowPref, setSnowPref] = useLocalStorage<boolean | null>('snow', null)
  const snowOn = snowPref ?? !prefersReducedMotion()

  useEffect(() => {
    document.title = route.name === 'home' ? 'Ting & Pai 北海道冬旅｜OUR WINTER JOURNEY' : `${TITLES[route.name]}｜Ting & Pai 北海道冬旅`
  }, [route.name])

  let page
  switch (route.name) {
    case 'itinerary':
      page = <Itinerary now={now} dayParam={route.param} />
      break
    case 'transport':
      page = <Transport />
      break
    case 'hotels':
      page = <Hotels />
      break
    case 'food':
      page = <Food />
      break
    case 'map':
      page = (
        <Suspense fallback={<p className="py-10 text-center text-soft">地圖載入中…</p>}>
          <MapPage />
        </Suspense>
      )
      break
    case 'checklist':
      page = <Checklist />
      break
    case 'guide':
      page = <Guide />
      break
    default:
      page = <Home now={now} />
  }

  return (
    <>
      {/* 飄雪只在根層掛載一次，切換頁面不會重建 */}
      <SnowCanvas enabled={snowOn} />
      <Layout route={route.name} snowOn={snowOn} onToggleSnow={() => setSnowPref(!snowOn)}>
        <ErrorBoundary label={TITLES[route.name]} resetKey={`${route.name}/${route.param ?? ''}`}>
          {page}
        </ErrorBoundary>
      </Layout>
    </>
  )
}
