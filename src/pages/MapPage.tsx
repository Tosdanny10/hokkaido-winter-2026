import { useEffect, useMemo, useRef, useState } from 'react'
import { MapPin, Navigation, WifiOff } from 'lucide-react'
import type { Map as LeafletMap, LayerGroup } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Card, LinkButton, PageHeader } from '../components/ui'
import { days } from '../data/itinerary'
import { places } from '../data/places'
import type { Place } from '../data/types'
import { dayOverviewUrl, mapsSearchUrl } from '../lib/maps'

const CAT: Record<Place['category'], { label: string; color: string }> = {
  stay: { label: '住宿', color: '#E8A0B4' },
  food: { label: '餐廳', color: '#F2B880' },
  sight: { label: '景點', color: '#7FB8DC' },
  station: { label: '車站', color: '#8FA9BD' },
  shop: { label: '購物', color: '#B49BD6' },
  airport: { label: '機場', color: '#6E8AA0' },
}

type Filter = 'all' | 'day-1' | 'day-2' | 'day-3' | 'day-4'

function placesFor(filter: Filter): Place[] {
  const jp = places.filter((p) => p.area !== '台灣' && p.lat !== undefined)
  if (filter === 'all') return jp
  const day = days.find((d) => d.id === filter)
  const ids = new Set(day?.items.flatMap((it) => [it.placeId, it.move?.fromPlace, it.move?.toPlace]).filter(Boolean))
  return jp.filter((p) => ids.has(p.id))
}

export function MapPage() {
  const [filter, setFilter] = useState<Filter>('all')
  const [online, setOnline] = useState(() => navigator.onLine)
  const [ready, setReady] = useState(false)
  const el = useRef<HTMLDivElement>(null)
  const mapRef = useRef<LeafletMap | null>(null)
  const layerRef = useRef<LayerGroup | null>(null)
  const list = useMemo(() => placesFor(filter), [filter])

  useEffect(() => {
    const on = () => setOnline(true)
    const off = () => setOnline(false)
    window.addEventListener('online', on)
    window.addEventListener('offline', off)
    return () => {
      window.removeEventListener('online', on)
      window.removeEventListener('offline', off)
    }
  }, [])

  // 建立地圖（只建立一次）
  useEffect(() => {
    let cancelled = false
    void import('leaflet').then((L) => {
      if (cancelled || !el.current || mapRef.current) return
      const map = L.map(el.current, { zoomControl: true, attributionControl: true, scrollWheelZoom: false })
      // OpenStreetMap 標準圖磚：保留來源署名；不預先下載或離線快取圖磚（遵守 OSM Tile Usage Policy）
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
      }).addTo(map)
      layerRef.current = L.layerGroup().addTo(map)
      mapRef.current = map
      setReady(true)
    })
    return () => {
      cancelled = true
      mapRef.current?.remove()
      mapRef.current = null
      layerRef.current = null
    }
  }, [])

  // 依篩選繪製標記
  useEffect(() => {
    void import('leaflet').then((L) => {
      const map = mapRef.current
      const layer = layerRef.current
      if (!map || !layer) return
      layer.clearLayers()
      const pts: [number, number][] = []
      list.forEach((p) => {
        if (p.lat === undefined || p.lng === undefined) return
        const c = CAT[p.category]
        const icon = L.divIcon({
          className: '',
          html: `<span class="hw-pin" style="--pin:${c.color}"><span></span></span>`,
          iconSize: [28, 28],
          iconAnchor: [14, 26],
          popupAnchor: [0, -24],
        })
        const popup = document.createElement('div')
        popup.className = 'hw-popup'
        const title = document.createElement('strong')
        title.textContent = p.name
        const ja = document.createElement('div')
        ja.textContent = p.ja
        ja.lang = 'ja'
        const a = document.createElement('a')
        a.href = mapsSearchUrl(p.query)
        a.target = '_blank'
        a.rel = 'noopener noreferrer'
        a.textContent = '在 Google Maps 開啟'
        popup.append(title, ja, a)
        L.marker([p.lat, p.lng], { icon, title: p.name, alt: p.name }).bindPopup(popup).addTo(layer)
        pts.push([p.lat, p.lng])
      })
      if (pts.length) map.fitBounds(pts, { padding: [36, 36], maxZoom: 16 })
    })
  }, [list, ready])

  const selectedDay = days.find((d) => d.id === filter)

  return (
    <div>
      <PageHeader en="MAP" title="景點地圖">
        地圖座標為概略位置，實際導航請使用各地點的 Google Maps 按鈕（以日文名稱搜尋）。
      </PageHeader>

      <div role="tablist" aria-label="篩選日期" className="mb-4 flex max-w-full gap-2 overflow-x-auto pb-1">
        {(['all', 'day-1', 'day-2', 'day-3', 'day-4'] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold ${filter === f ? 'border-rose/50 bg-sakura text-ink' : 'border-mist bg-white text-soft'}`}
          >
            {f === 'all' ? '全部' : `DAY ${f.slice(-1).padStart(2, '0')}`}
          </button>
        ))}
      </div>

      <Card className="overflow-hidden">
        {!online && (
          <p className="flex items-center gap-2 bg-[#FFF4E0] px-4 py-2 text-xs font-bold text-[#A9783A]">
            <WifiOff className="h-4 w-4" aria-hidden="true" /> 目前離線，地圖圖磚可能無法載入；下方地點清單仍可使用。
          </p>
        )}
        <div ref={el} className="h-[52vh] min-h-[320px] w-full bg-frost" aria-label="北海道行程地圖" role="region" />
      </Card>

      {selectedDay && (
        <div className="mt-4">
          <LinkButton href={dayOverviewUrl(selectedDay.routePlaces, selectedDay.items.every((it) => !it.move || it.move.mode === 'walking'))} kind="nav" primary>
            DAY {String(selectedDay.no).padStart(2, '0')} 整日路線總覽
          </LinkButton>
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-3 text-xs font-bold text-soft">
        {Object.entries(CAT).map(([k, v]) => (
          <span key={k} className="inline-flex items-center gap-1">
            <span className="h-3 w-3 rounded-full" style={{ background: v.color }} />
            {v.label}
          </span>
        ))}
      </div>

      <ul className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {list.map((p) => (
          <li key={p.id} className="min-w-0">
            <Card className="flex min-w-0 items-center gap-3 p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full" style={{ background: `${CAT[p.category].color}33` }}>
                <MapPin className="h-4 w-4 text-ink" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold text-ink">{p.name}</span>
                <span lang="ja" className="block truncate font-ja text-xs text-soft">
                  {p.area}・{p.ja}
                </span>
              </span>
              <a
                href={mapsSearchUrl(p.query)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`在 Google Maps 開啟 ${p.name}`}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ice text-ink"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
              </a>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  )
}
