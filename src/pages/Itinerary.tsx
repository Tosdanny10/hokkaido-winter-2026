import { Info } from 'lucide-react'
import { Illustration } from '../components/Illustration'
import { TimelineItem } from '../components/TimelineItem'
import { NowNext } from '../components/TripStatus'
import { Card, LinkButton, PageHeader } from '../components/ui'
import { days } from '../data/itinerary'
import { href } from '../hooks/useHashRoute'
import { dayOverviewUrl } from '../lib/maps'
import { currentAndNext, currentDayNo, tripPhase } from '../lib/time'

export function Itinerary({ now, dayParam }: { now: number; dayParam?: string }) {
  const todayNo = currentDayNo(now)
  const selected = days.find((d) => d.id === dayParam) ?? days.find((d) => d.no === todayNo) ?? days[0]
  const { current, next } = tripPhase(now) === 'during' ? currentAndNext(now) : { current: undefined, next: undefined }
  const allWalking = selected.items.every((it) => !it.move || it.move.mode === 'walking')

  return (
    <div>
      <PageHeader en="ITINERARY" title="每日行程">
        時間標示說明：<b>已購票</b>為已購買的班次；<b>航班表定時刻</b>以航空公司為準；<b>規劃時段</b>與<b>約略時間</b>為預定安排，並非已訂票的確切班次。
      </PageHeader>

      {/* 日期分頁 */}
      <div className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-20 -mx-4 mb-5 bg-white/80 px-4 py-2 backdrop-blur md:top-16">
        <div role="tablist" aria-label="選擇日期" className="grid grid-cols-4 gap-2">
          {days.map((d) => {
            const active = d.id === selected.id
            return (
              <a
                key={d.id}
                role="tab"
                aria-selected={active}
                href={href('itinerary', d.id)}
                className={`rounded-2xl border px-1 py-2 text-center transition ${active ? 'border-rose/50 bg-sakura text-ink' : 'border-mist bg-white text-soft'}`}
              >
                <span className="block font-round text-xs font-extrabold tracking-widest">DAY {String(d.no).padStart(2, '0')}</span>
                <span className="block text-[11px] font-bold">{d.date.slice(5).replace('-', '/')}</span>
              </a>
            )
          })}
        </div>
      </div>

      {tripPhase(now) === 'during' && (
        <div className="mb-5">
          <NowNext now={now} />
        </div>
      )}

      <Card className="mb-6 overflow-hidden" as="section">
        <div className="flex flex-col gap-4 p-5 md:flex-row md:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center self-center rounded-3xl bg-ice">
            <Illustration name={selected.illustration} className="h-20 w-20" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-round text-sm font-extrabold tracking-widest text-rose">
              DAY {String(selected.no).padStart(2, '0')}・{selected.date.replaceAll('-', '/')} {selected.weekday}
            </p>
            <h2 className="text-2xl font-bold text-ink">{selected.title}</h2>
            <p className="font-round text-xs font-bold tracking-widest text-soft">{selected.subtitle}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink">{selected.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <LinkButton href={dayOverviewUrl(selected.routePlaces, allWalking)} kind="nav" primary>
                整日路線總覽
              </LinkButton>
            </div>
            {!allWalking && <p className="mt-1.5 text-[11px] text-soft">多站點路線會在 Google Maps 開啟，交通方式請在 App 內切換；各段導航請看下方每個行程。</p>}
          </div>
        </div>
        {selected.notes.length > 0 && (
          <ul className="space-y-1.5 border-t border-dashed border-mist bg-frost px-5 py-4 text-[13px] text-ink">
            {selected.notes.map((n) => (
              <li key={n} className="flex gap-2">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                {n}
              </li>
            ))}
          </ul>
        )}
      </Card>

      <ol className="relative space-y-3 before:absolute before:bottom-4 before:left-[24px] before:top-4 before:w-0.5 before:rounded before:bg-mist md:before:left-[28px]" aria-label={`DAY ${selected.no} 行程時間軸`}>
        {selected.items.map((it) => (
          <TimelineItem key={it.id} item={it} highlight={current?.id === it.id ? 'now' : next?.id === it.id ? 'next' : undefined} />
        ))}
      </ol>

      <div className="mt-6 flex justify-between text-sm font-bold">
        {selected.no > 1 ? (
          <a className="inline-flex items-center gap-1 text-soft hover:text-ink" href={href('itinerary', `day-${selected.no - 1}`)}>
            ← DAY {String(selected.no - 1).padStart(2, '0')}
          </a>
        ) : (
          <span />
        )}
        {selected.no < days.length && (
          <a className="inline-flex items-center gap-1 text-soft hover:text-ink" href={href('itinerary', `day-${selected.no + 1}`)}>
            DAY {String(selected.no + 1).padStart(2, '0')} →
          </a>
        )}
      </div>
    </div>
  )
}
