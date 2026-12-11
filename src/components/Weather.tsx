import { useCallback, useEffect, useState } from 'react'
import { CloudSnow, Droplets, ExternalLink, RefreshCw, Thermometer } from 'lucide-react'
import { L } from '../data/links'
import { ErrorBoundary } from './ErrorBoundary'
import { Card } from './ui'

/**
 * 天氣：Open-Meteo（免金鑰、可合法使用，資料授權 CC BY 4.0）。
 * 只顯示 API 實際回傳的預報；旅行日期超出預報範圍時顯示「尚無有效預報」，不推估。
 */
const SPOTS = [
  { id: 'sapporo', name: '札幌', ja: '札幌', lat: 43.0618, lng: 141.3545 },
  { id: 'jozankei', name: '定山溪', ja: '定山渓', lat: 42.9665, lng: 141.163 },
  { id: 'otaru', name: '小樽', ja: '小樽', lat: 43.1907, lng: 140.9947 },
] as const

const TRIP_DATES = ['2026-12-25', '2026-12-26', '2026-12-27', '2026-12-28']

type Num = number | null | undefined
interface Daily {
  time?: string[]
  temperature_2m_max?: Num[]
  temperature_2m_min?: Num[]
  snowfall_sum?: Num[]
  precipitation_probability_max?: Num[]
  weather_code?: Num[]
}
interface Resp {
  current?: { time?: string; temperature_2m?: Num; weather_code?: Num }
  daily?: Daily
}

const isNum = (v: Num): v is number => typeof v === 'number' && Number.isFinite(v)
const fmtTemp = (v: Num) => (isNum(v) ? `${Math.round(v)}°` : '—')
const fmtSnow = (v: Num) => (isNum(v) ? `${v.toFixed(1)}cm` : '—')
const fmtPct = (v: Num) => (isNum(v) ? `${Math.round(v)}%` : '—')
const wmo = (v: Num) => (isNum(v) ? (WMO[v] ?? '—') : '—')

const WMO: Record<number, string> = {
  0: '晴', 1: '晴時多雲', 2: '多雲', 3: '陰', 45: '霧', 48: '霧凇',
  51: '毛毛雨', 53: '毛毛雨', 55: '毛毛雨', 56: '凍雨', 57: '凍雨',
  61: '小雨', 63: '雨', 65: '大雨', 66: '凍雨', 67: '凍雨',
  71: '小雪', 73: '雪', 75: '大雪', 77: '雪粒', 80: '陣雨', 81: '陣雨', 82: '強陣雨',
  85: '陣雪', 86: '強陣雪', 95: '雷雨', 96: '雷雨夾冰雹', 99: '雷雨夾冰雹',
}

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ok'; data: Resp[]; fetchedAt: number }

export function Weather() {
  return (
    <ErrorBoundary label="天氣資訊">
      <WeatherInner />
    </ErrorBoundary>
  )
}

function WeatherInner() {
  const [state, setState] = useState<State>({ status: 'loading' })

  const load = useCallback(async (showLoading = true) => {
    if (showLoading) setState({ status: 'loading' })
    const url =
      'https://api.open-meteo.com/v1/forecast?' +
      new URLSearchParams({
        latitude: SPOTS.map((s) => s.lat).join(','),
        longitude: SPOTS.map((s) => s.lng).join(','),
        current: 'temperature_2m,weather_code',
        daily: 'temperature_2m_max,temperature_2m_min,snowfall_sum,precipitation_probability_max,weather_code',
        timezone: 'Asia/Tokyo',
        forecast_days: '16',
      }).toString()
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json = (await res.json()) as Resp | Resp[]
      const data = (Array.isArray(json) ? json : [json]).filter((x): x is Resp => typeof x === 'object' && x !== null)
      setState({ status: 'ok', data, fetchedAt: Date.now() })
    } catch {
      setState({ status: 'error', message: '目前無法取得天氣資料（可能是離線或網路不穩）。' })
    }
  }, [])

  useEffect(() => {
    void load(false)
  }, [load])

  return (
    <Card as="section" className="p-4 md:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <CloudSnow className="h-5 w-5 text-ink" aria-hidden="true" />
        <h2 className="font-bold text-ink">旅行期間天氣</h2>
        <button
          type="button"
          onClick={() => void load()}
          className="ml-auto inline-flex items-center gap-1 rounded-full border border-mist bg-frost px-3 py-1.5 text-xs font-bold text-ink"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" /> 重新整理
        </button>
      </div>

      {state.status === 'loading' && <p className="mt-3 text-sm text-soft">讀取天氣中…</p>}
      {state.status === 'error' && <p className="mt-3 text-sm text-soft">{state.message}</p>}

      {state.status === 'ok' && (
        <>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {SPOTS.map((spot, i) => {
              const d = state.data[i]
              return <SpotCard key={spot.id} name={spot.name} ja={spot.ja} resp={d} />
            })}
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-soft">
            資料更新：{new Intl.DateTimeFormat('zh-TW', { timeZone: 'Asia/Tokyo', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(state.fetchedAt)}（日本時間）・
            天氣資料：
            <a className="underline" href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">
              Open-Meteo.com
            </a>
            （CC BY 4.0）。預報最多約 16 天，僅供參考。
          </p>
        </>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <a href={L.jma} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full border border-mist bg-frost px-3 py-1.5 text-xs font-bold text-ink">
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> 日本氣象廳
        </a>
        <a href={L.jrOperation} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full border border-mist bg-frost px-3 py-1.5 text-xs font-bold text-ink">
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> JR 北海道 列車運行情報
        </a>
      </div>
    </Card>
  )
}

function SpotCard({ name, ja, resp }: { name: string; ja: string; resp?: Resp }) {
  const daily = resp?.daily
  const rows = TRIP_DATES.map((date) => {
    let idx = Array.isArray(daily?.time) ? daily.time.indexOf(date) : -1
    // 該日沒有任何有效數值時，視為尚無有效預報
    if (idx >= 0 && !isNum(daily?.temperature_2m_max?.[idx]) && !isNum(daily?.weather_code?.[idx])) idx = -1
    return { date, idx }
  })
  const anyValid = rows.some((r) => r.idx >= 0)

  return (
    <div className="rounded-2xl border border-mist bg-frost/60 p-3">
      <div className="flex items-baseline gap-2">
        <h3 className="font-bold text-ink">{name}</h3>
        <span lang="ja" className="font-ja text-xs text-soft">
          {ja}
        </span>
        {isNum(resp?.current?.temperature_2m) && (
          <span className="ml-auto flex items-center gap-1 text-sm font-bold text-ink">
            <Thermometer className="h-4 w-4 text-soft" aria-hidden="true" />
            現在 {fmtTemp(resp?.current?.temperature_2m)}C・{wmo(resp?.current?.weather_code)}
          </span>
        )}
      </div>
      {!anyValid && <p className="mt-2 rounded-xl bg-white px-3 py-2 text-sm font-bold text-soft">尚無有效預報</p>}
      {anyValid && (
        <ul className="mt-2 space-y-1.5">
          {rows.map(({ date, idx }) => (
            <li key={date} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[13px]">
              <span className="w-11 font-round font-bold tabular-nums text-ink">{date.slice(5).replace('-', '/')}</span>
              {idx < 0 || !daily ? (
                <span className="text-soft">尚無有效預報</span>
              ) : (
                <>
                  <span className="w-14 text-ink">{wmo(daily.weather_code?.[idx])}</span>
                  <span className="tabular-nums text-ink">
                    {fmtTemp(daily.temperature_2m_min?.[idx])} / {fmtTemp(daily.temperature_2m_max?.[idx])}
                  </span>
                  <span className="ml-auto flex items-center gap-2 text-soft">
                    <span className="flex items-center gap-0.5" title="降雪量">
                      <CloudSnow className="h-3.5 w-3.5" aria-hidden="true" />
                      {fmtSnow(daily.snowfall_sum?.[idx])}
                    </span>
                    <span className="flex items-center gap-0.5" title="降水機率">
                      <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
                      {fmtPct(daily.precipitation_probability_max?.[idx])}
                    </span>
                  </span>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
