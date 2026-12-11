import { CalendarClock } from 'lucide-react'
import { Illustration } from '../components/Illustration'
import { BookingBadge, Card, LinkButton, PageHeader, Pill } from '../components/ui'
import { restaurants } from '../data/restaurants'
import { mapsSearchUrl } from '../lib/maps'

export function Food() {
  return (
    <div>
      <PageHeader en="FOOD GUIDE" title="美食指南">
        依行程順序排列。Tabelog 連結皆已核對為對應店家頁；營業時間與公休請以店家公告為準。
      </PageHeader>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {restaurants.map((r) => (
          <Card key={r.id} as="article" className="flex flex-col p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-frost">
                <Illustration name={r.icon} className="h-12 w-12" />
              </span>
              <div className="min-w-0">
                <p className="font-round text-xs font-extrabold tracking-widest text-rose">{r.day}</p>
                <h2 className="font-bold leading-snug text-ink">{r.name}</h2>
                <p lang="ja" className="font-ja text-xs text-soft">
                  {r.ja}
                </p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Pill>
                <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                {r.when}
              </Pill>
              <Pill className="bg-sakura/70">{r.genre}</Pill>
              {r.booking ? <BookingBadge status={r.booking} /> : <span className="inline-flex items-center rounded-full border border-mist px-2 py-0.5 text-[11px] font-bold text-soft">{r.bookingText}</span>}
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-ink">{r.description}</p>
            <ul className="mt-2 space-y-1 text-[13px] text-soft">
              {r.tips.map((t) => (
                <li key={t}>・{t}</li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              {r.bookingUrl && (
                <LinkButton href={r.bookingUrl} kind="ticket" primary>
                  訂位
                </LinkButton>
              )}
              <LinkButton href={mapsSearchUrl(r.mapQuery)} kind="map">
                Google Maps
              </LinkButton>
              {r.tabelogUrl && (
                <LinkButton href={r.tabelogUrl} kind="tabelog">
                  {r.tabelogExact ? 'Tabelog 評價' : 'Tabelog 搜尋'}
                </LinkButton>
              )}
              {r.officialUrl && r.officialUrl !== r.bookingUrl && <LinkButton href={r.officialUrl}>官方網站</LinkButton>}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
