import { ArrowRight, Compass, MapPin, Navigation, PartyPopper } from 'lucide-react'
import { getPlace } from '../data/places'
import { href } from '../hooks/useHashRoute'
import { placeDirUrl, placeSearchUrl } from '../lib/maps'
import { TRIP_START, type TimedItem, clockIn, countdownParts, currentAndNext, currentDayNo, dayById, tripPhase, TZ_LABEL } from '../lib/time'
import { Illustration } from './Illustration'
import { Card, TimeKindBadge, Washi } from './ui'

/** 首頁倒數／旅行中／旅程完成 */
export function Countdown({ now }: { now: number }) {
  const phase = tripPhase(now)

  if (phase === 'after') {
    return (
      <Card className="px-5 py-6 text-center">
        <PartyPopper className="mx-auto h-8 w-8 text-rose" aria-hidden="true" />
        <p className="mt-2 text-xl font-bold text-ink">旅程已完成</p>
        <p className="mt-1 text-sm text-soft">謝謝一起走過的北海道冬天。</p>
      </Card>
    )
  }

  if (phase === 'during') {
    const no = currentDayNo(now) ?? 1
    const day = dayById(`day-${no}`)
    return (
      <Card className="px-5 py-5">
        <Washi className="-top-2 left-6" />
        <p className="font-round text-xs font-bold tracking-[0.25em] text-soft">TRAVELING NOW</p>
        <p className="mt-1 text-2xl font-bold text-ink">
          旅行第 <span className="font-round text-4xl text-rose">{no}</span> 天
        </p>
        {day && (
          <p className="mt-1 text-sm text-soft">
            DAY {String(no).padStart(2, '0')}・{day.title}
          </p>
        )}
        <p className="mt-2 text-xs text-soft">
          日本 {clockIn(now, 'Asia/Tokyo')}｜台灣 {clockIn(now, 'Asia/Taipei')}
        </p>
      </Card>
    )
  }

  const { days, hours, minutes } = countdownParts(now)
  const units = [
    { v: days, l: '天', en: 'DAYS' },
    { v: hours, l: '小時', en: 'HOURS' },
    { v: minutes, l: '分鐘', en: 'MINS' },
  ]
  return (
    <Card className="px-5 py-5 text-center">
      <Washi className="-top-2 left-1/2 -translate-x-1/2" color="mist" />
      <p className="font-round text-xs font-bold tracking-[0.25em] text-soft">COUNTDOWN</p>
      <p className="mt-1 text-sm font-bold text-ink">距離出發還有</p>
      <div className="mt-3 grid grid-cols-3 gap-2" role="timer" aria-live="off">
        {units.map((u) => (
          <div key={u.en} className="rounded-2xl bg-frost px-2 py-3">
            <div className="font-round text-3xl font-extrabold tabular-nums text-ink md:text-4xl">{u.v}</div>
            <div className="text-xs font-bold text-soft">{u.l}</div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-soft">
        出發：{TZ_LABEL['Asia/Taipei']} {new Intl.DateTimeFormat('zh-TW', { timeZone: 'Asia/Taipei', month: 'numeric', day: 'numeric' }).format(TRIP_START)}{' '}
        01:30 從竹北出發
      </p>
    </Card>
  )
}

/** 現在該去哪裡 */
export function NowNext({ now, compact = false }: { now: number; compact?: boolean }) {
  const phase = tripPhase(now)
  const { current, next } = currentAndNext(now)

  if (phase === 'after') return null

  const nextUrl = next
    ? next.move && next.move.mode !== 'flight' && next.move.mode !== 'none'
      ? placeDirUrl(next.move.fromPlace, next.move.toPlace, next.move.mode)
      : placeSearchUrl(next.placeId)
    : undefined

  return (
    <Card className="overflow-hidden" as="section">
      <div className="flex items-center gap-2 border-b border-dashed border-mist bg-frost px-4 py-3">
        <Compass className="h-5 w-5 text-ink" aria-hidden="true" />
        <h2 className="font-bold text-ink">現在該去哪裡</h2>
        <span className="ml-auto text-xs font-bold text-soft">日本 {clockIn(now, 'Asia/Tokyo')}・台灣 {clockIn(now, 'Asia/Taipei')}</span>
      </div>
      <div className={`grid gap-3 p-4 ${compact ? '' : 'md:grid-cols-2'}`}>
        {phase === 'before' && (
          <p className="text-sm text-soft md:col-span-2">旅程尚未開始。出發當天這裡會依日本／台灣當地時間，自動顯示目前行程與下一站。</p>
        )}
        {current && (
          <StatusBox label="目前行程" item={current} tone="now" />
        )}
        {next && <StatusBox label={phase === 'before' ? '第一站' : '下一站'} item={next} tone="next" url={nextUrl} />}
      </div>
    </Card>
  )
}

function StatusBox({
  label,
  item,
  tone,
  url,
}: {
  label: string
  item: TimedItem
  tone: 'now' | 'next'
  url?: string
}) {
  const place = getPlace(item.placeId)
  return (
    <div className={`rounded-2xl border p-3 ${tone === 'now' ? 'border-sakura bg-[#FFF8FA]' : 'border-mist bg-white'}`}>
      <p className="text-xs font-bold text-soft">{label}</p>
      <div className="mt-1 flex items-start gap-3">
        <Illustration name={item.icon} className="h-10 w-10 shrink-0" />
        <div className="min-w-0">
          <p className="font-round font-extrabold tabular-nums text-ink">
            {item.date.slice(5).replace('-', '/')} {item.timeKind === 'approx' ? '約 ' : ''}
            {item.time} <span className="text-[11px] font-bold text-soft">{TZ_LABEL[item.tz]}</span>
          </p>
          <p className="font-bold leading-snug text-ink">{item.title}</p>
          {place && (
            <p className="mt-0.5 flex items-center gap-1 text-xs text-soft">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {place.name}
            </p>
          )}
          <div className="mt-1.5">
            <TimeKindBadge kind={item.timeKind} />
          </div>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap gap-2 text-[13px] font-bold">
        <a href={`${href('itinerary', item.dayId)}`} className="inline-flex items-center gap-1 rounded-full bg-frost px-3 py-1.5 text-ink">
          看詳細 <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        {url && (
          <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full bg-ice px-3 py-1.5 text-ink">
            <Navigation className="h-3.5 w-3.5" aria-hidden="true" /> 導航
          </a>
        )}
      </div>
    </div>
  )
}
