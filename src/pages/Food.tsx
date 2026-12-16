import { CalendarClock } from 'lucide-react'
import { Illustration } from '../components/Illustration'
import { BookingBadge, Card, LinkButton, PageHeader, Pill } from '../components/ui'
import { restaurants } from '../data/restaurants'
import { mapsSearchUrl } from '../lib/maps'

export function Food() {
  return (
    <div>
      <PageHeader en="FOOD GUIDE" title="美食指南">
        依行程順序排列。已訂位餐廳的內容依確認信整理（不含訂位編號、姓名、聯絡方式與金額）。營業時間與公休請以店家公告為準。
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
              <BookingBadge status={r.booking} />
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-ink">{r.description}</p>
            {r.reservation && (
              <dl className="mt-3 grid grid-cols-[4.5em,1fr] gap-x-2 gap-y-1 rounded-2xl border border-[#CBE6D6] bg-[#F3FAF6] p-3 text-[13px]">
                <dt className="col-span-2 mb-0.5 text-xs font-bold text-[#4F8A6A]">確認信內容</dt>
                {r.reservation.map((x) => (
                  <div key={x.label} className="contents">
                    <dt className="text-soft">{x.label}</dt>
                    <dd className="text-ink">{x.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <ul className="mt-2 space-y-1 text-[13px] text-soft">
              {r.tips.map((t) => (
                <li key={t}>・{t}</li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              {r.bookingUrl && (
                <LinkButton href={r.bookingUrl} kind="ticket" primary>
                  {r.bookingLabel ?? '訂位'}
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
