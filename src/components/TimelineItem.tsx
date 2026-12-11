import { useState } from 'react'
import { AlertCircle, ArrowRight, Check, ChevronDown, Clock, Footprints, TrainFront } from 'lucide-react'
import { getPlace } from '../data/places'
import type { ItineraryItem } from '../data/types'
import { useDoneMap } from '../hooks/useDoneMap'
import { placeDirUrl, placeSearchUrl } from '../lib/maps'
import { TZ_LABEL } from '../lib/time'
import { Illustration } from './Illustration'
import { BookingBadge, LinkButton, TimeKindBadge } from './ui'

const MODE_LABEL: Record<string, string> = {
  walking: '步行',
  transit: '大眾運輸',
  driving: '開車',
  flight: '飛機',
  none: '—',
}

export function TimelineItem({ item, highlight }: { item: ItineraryItem; highlight?: 'now' | 'next' }) {
  const [open, setOpen] = useState(highlight === 'now')
  const [done, setDone] = useDoneMap()
  const isDone = Boolean(done[item.id])
  const place = getPlace(item.placeId)
  const mv = item.move
  const navMode = mv && (mv.mode === 'walking' || mv.mode === 'transit' || mv.mode === 'driving') ? mv.mode : undefined
  const navUrl = navMode ? placeDirUrl(mv?.fromPlace, mv?.toPlace, navMode) : undefined
  const searchUrl = placeSearchUrl(item.placeId)
  const panelId = `panel-${item.id}`

  return (
    <li className="relative pl-14 md:pl-16" id={item.id}>
      {/* 時間軸圓點 */}
      <span
        aria-hidden="true"
        className={`absolute left-[11px] top-4 flex h-7 w-7 items-center justify-center rounded-full border-2 md:left-[15px] ${
          isDone ? 'border-[#A7D3B9] bg-[#E6F4EC]' : highlight === 'now' ? 'border-rose bg-sakura' : 'border-mist bg-white'
        }`}
      >
        {isDone ? <Check className="h-4 w-4 text-[#4F8A6A]" /> : <span className="h-2 w-2 rounded-full bg-sky" />}
      </span>

      <article
        className={`rounded-3xl border bg-white/95 shadow-soft transition ${
          highlight === 'now' ? 'border-rose/60 ring-2 ring-sakura' : highlight === 'next' ? 'border-sky/60' : 'border-mist'
        } ${isDone ? 'opacity-75' : ''}`}
      >
        <button
          type="button"
          className="flex w-full items-start gap-3 p-4 text-left"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-frost">
            <Illustration name={item.icon} className="h-11 w-11" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-round text-lg font-extrabold tabular-nums text-ink">
                {item.timeKind === 'approx' ? '約 ' : ''}
                {item.time}
              </span>
              <span className="text-[11px] font-bold text-soft">{TZ_LABEL[item.tz]}</span>
              {highlight === 'now' && <span className="rounded-full bg-rose px-2 py-0.5 text-[11px] font-bold text-white">進行中</span>}
              {highlight === 'next' && <span className="rounded-full bg-sky px-2 py-0.5 text-[11px] font-bold text-white">下一站</span>}
            </div>
            <h3 className={`mt-0.5 text-[15px] font-bold leading-snug text-ink ${isDone ? 'line-through decoration-soft/60' : ''}`}>{item.title}</h3>
            {item.ja && (
              <p lang="ja" className="font-ja text-xs text-soft">
                {item.ja}
              </p>
            )}
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              <TimeKindBadge kind={item.timeKind} />
              {item.booking && <BookingBadge status={item.booking} />}
            </div>
          </div>
          <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-soft transition ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>

        {open && (
          <div id={panelId} className="space-y-3 border-t border-dashed border-mist px-4 pb-4 pt-3 text-sm leading-relaxed text-ink">
            <p>{item.description}</p>

            {mv && mv.mode !== 'none' && (
              <div className="rounded-2xl bg-frost p-3">
                <p className="flex flex-wrap items-center gap-1.5 font-bold">
                  {mv.mode === 'walking' ? <Footprints className="h-4 w-4" aria-hidden="true" /> : <TrainFront className="h-4 w-4" aria-hidden="true" />}
                  {getPlace(mv.fromPlace)?.name ?? mv.fromLabel ?? '—'}
                  <ArrowRight className="h-3.5 w-3.5 text-soft" aria-hidden="true" />
                  {getPlace(mv.toPlace)?.name ?? mv.toLabel ?? '—'}
                </p>
                <dl className="mt-2 grid grid-cols-[auto,1fr] gap-x-3 gap-y-1 text-[13px]">
                  <dt className="text-soft">移動方式</dt>
                  <dd>{MODE_LABEL[mv.mode]}</dd>
                  <dt className="text-soft">交通工具</dt>
                  <dd>{mv.vehicle}</dd>
                  <dt className="text-soft">預估時間</dt>
                  <dd className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-soft" aria-hidden="true" />
                    {mv.duration}
                  </dd>
                </dl>
                {mv.steps.length > 0 && (
                  <ol className="mt-2 list-decimal space-y-1 pl-5 text-[13px]">
                    {mv.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                )}
              </div>
            )}

            {item.notes && item.notes.length > 0 && (
              <ul className="space-y-1 rounded-2xl border border-[#F3DDB5] bg-[#FFFBF3] p-3 text-[13px]">
                {item.notes.map((n) => (
                  <li key={n} className="flex gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C69A5A]" aria-hidden="true" />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-2">
              {item.bookingUrl && (
                <LinkButton href={item.bookingUrl} kind="ticket" primary>
                  {item.bookingLabel ?? '訂位／票券'}
                </LinkButton>
              )}
              {navUrl && (
                <LinkButton href={navUrl} kind="nav">
                  Google Maps 導航
                </LinkButton>
              )}
              {searchUrl && (
                <LinkButton href={searchUrl} kind="map">
                  {place?.name ?? '地圖'}
                </LinkButton>
              )}
              {item.officialUrl && item.officialUrl !== item.bookingUrl && (
                <LinkButton href={item.officialUrl} kind="web">
                  官方網站
                </LinkButton>
              )}
              {item.tabelogUrl && (
                <LinkButton href={item.tabelogUrl} kind="tabelog">
                  {item.tabelogExact ? 'Tabelog 評價' : 'Tabelog 搜尋'}
                </LinkButton>
              )}
            </div>

            <label className="flex cursor-pointer items-center gap-2 pt-1 text-[13px] font-bold text-soft">
              <input
                type="checkbox"
                className="h-5 w-5 rounded border-mist accent-[#7FB89A]"
                checked={isDone}
                onChange={(e) => setDone((m) => ({ ...m, [item.id]: e.target.checked }))}
              />
              標記為已完成
            </label>
          </div>
        )}
      </article>
      {place && !open && <span className="sr-only">地點：{place.name}</span>}
    </li>
  )
}
