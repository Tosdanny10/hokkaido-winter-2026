import { BedDouble, Bus, Car, ExternalLink, Info, Plane, ShieldAlert, Sparkles, Ticket, TrainFront, TramFront, UtensilsCrossed, WifiOff } from 'lucide-react'
import { Card, LinkButton, PageHeader } from '../components/ui'
import { L, linkGroups, type LinkGroup } from '../data/links'
import { kappaGuide, transportLegs, type TransportLeg } from '../data/transport'
import { mapsDirUrl } from '../lib/maps'

const LEG_ICON: Record<TransportLeg['icon'], typeof Plane> = { plane: Plane, train: TrainFront, bus: Bus, subway: TramFront, car: Car }
const GROUP_ICON: Record<LinkGroup['icon'], typeof Plane> = { ticket: Ticket, hotel: BedDouble, food: UtensilsCrossed, sight: Sparkles, info: Info }

export function Transport() {
  return (
    <div className="space-y-8">
      <PageHeader en="TRANSPORT & TICKETS" title="交通與票券">
        日本全程不租車：JR、河童 Liner、札幌地鐵，12/27 規劃包車（尚未預訂）。票券中心只提供官方入口，請自行登入查看票券，網站不保存任何訂單資料。
      </PageHeader>

      {/* 河童巴士電子票 */}
      <Card as="section" className="overflow-hidden">
        <div className="flex items-center gap-2 bg-sakura/70 px-5 py-3">
          <Ticket className="h-5 w-5 text-ink" aria-hidden="true" />
          <h2 className="font-bold text-ink">河童 Liner 電子車票使用方式</h2>
          <span lang="ja" className="font-ja text-xs text-soft">
            QUICK TRIP
          </span>
        </div>
        <div className="grid gap-5 p-5 md:grid-cols-2">
          <ol className="space-y-2">
            {kappaGuide.steps.map((s, i) => (
              <li key={s} className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ice font-round font-extrabold text-ink">{i + 1}</span>
                <span className="text-sm font-bold text-ink">{s}</span>
              </li>
            ))}
          </ol>
          <div>
            <ul className="space-y-1.5 rounded-2xl border border-[#F3DDB5] bg-[#FFFBF3] p-3 text-[13px] text-ink">
              {kappaGuide.rules.map((r) => (
                <li key={r} className="flex gap-2">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#C69A5A]" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2 text-center text-sm">
              <div className="rounded-2xl bg-frost p-3">
                <p className="text-xs font-bold text-soft">去程 12/25</p>
                <p className="font-bold text-ink">札幌 → 定山溪</p>
                <p className="text-xs text-soft">14:30・札幌站 → 定山渓温泉東2</p>
              </div>
              <div className="rounded-2xl bg-frost p-3">
                <p className="text-xs font-bold text-soft">回程 12/27（備案）</p>
                <p className="font-bold text-ink">定山溪 → 札幌</p>
                <p className="text-xs text-soft">已購 11:45 班次・包車確認後取消</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <LinkButton href={L.kappaTicket} kind="ticket" primary>
                開啟 QUICK TRIP 電子車票
              </LinkButton>
              <LinkButton href={L.kappaInfo}>河童 Liner 官方資訊</LinkButton>
            </div>
            <p className="mt-2 flex items-center gap-1 text-[11px] text-soft">
              <WifiOff className="h-3.5 w-3.5" aria-hidden="true" /> 電子車票需連網開啟，無法離線使用。
            </p>
          </div>
        </div>
      </Card>

      {/* 每段交通 */}
      <section aria-labelledby="legs-title">
        <h2 id="legs-title" className="mb-3 text-lg font-bold text-ink">
          每段交通怎麼搭
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {transportLegs.map((leg) => {
            const Icon = LEG_ICON[leg.icon]
            return (
              <Card key={leg.id} as="article" className="p-5">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-ice">
                    <Icon className="h-5 w-5 text-ink" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold leading-snug text-ink">{leg.title}</h3>
                    {leg.ja && (
                      <p lang="ja" className="font-ja text-xs text-soft">
                        {leg.ja}
                      </p>
                    )}
                    <p className="mt-1 text-xs font-bold text-soft">{leg.when}</p>
                    <span
                      className={`mt-1.5 inline-block rounded-full border px-2 py-0.5 text-[11px] font-bold ${
                        leg.status === 'booked'
                          ? 'border-[#CBE6D6] bg-[#E6F4EC] text-[#4F8A6A]'
                          : leg.status === 'cancel'
                            ? 'border-[#F5C9CC] bg-[#FDECEC] text-[#B4545C]'
                            : 'border-[#F3DDB5] bg-[#FFF4E0] text-[#A9783A]'
                      }`}
                    >
                      {leg.statusText}
                    </span>
                  </div>
                </div>
                <dl className="mt-3 grid grid-cols-[5.5em,1fr] gap-x-3 gap-y-1.5 text-[13px] leading-relaxed">
                  <dt className="text-soft">從哪裡出發</dt>
                  <dd className="text-ink">{leg.from}</dd>
                  <dt className="text-soft">到哪裡搭車</dt>
                  <dd className="text-ink">{leg.board}</dd>
                  <dt className="text-soft">搭乘路線</dt>
                  <dd className="text-ink">{leg.line}</dd>
                  <dt className="text-soft">方向</dt>
                  <dd className="text-ink">{leg.direction}</dd>
                  <dt className="text-soft">下車站</dt>
                  <dd className="text-ink">{leg.alight}</dd>
                  <dt className="text-soft">下車後</dt>
                  <dd className="text-ink">{leg.walk}</dd>
                  <dt className="text-soft">購票／票券</dt>
                  <dd className="text-ink">{leg.ticket}</dd>
                  <dt className="text-soft">大型行李</dt>
                  <dd className="text-ink">{leg.luggage}</dd>
                  <dt className="text-soft">下雪延誤</dt>
                  <dd className="text-ink">{leg.backup}</dd>
                </dl>
                <div className="mt-3 flex flex-wrap gap-2">
                  <LinkButton href={mapsDirUrl(leg.nav.origin, leg.nav.destination, leg.nav.mode)} kind="nav">
                    Google Maps 導航
                  </LinkButton>
                  {leg.links.map((l) => (
                    <LinkButton key={l.url + l.label} href={l.url} kind={l.url === L.kappaTicket ? 'ticket' : 'web'} primary={l.url === L.kappaTicket}>
                      {l.label}
                    </LinkButton>
                  ))}
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      {/* 票券中心 */}
      <section aria-labelledby="links-title">
        <h2 id="links-title" className="mb-1 text-lg font-bold text-ink">
          票券中心・官方網站
        </h2>
        <p className="mb-3 text-xs text-soft">一鍵開啟官方網站；標示「需連網」的頁面須登入操作，無法離線使用。</p>
        <div className="grid gap-4 md:grid-cols-2">
          {linkGroups.map((g) => {
            const Icon = GROUP_ICON[g.icon]
            return (
              <Card key={g.id} as="section" className="p-5">
                <h3 className="mb-2 flex items-center gap-2 font-bold text-ink">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {g.title}
                </h3>
                <ul className="divide-y divide-dashed divide-mist">
                  {g.items.map((it) => (
                    <li key={it.id}>
                      <a href={it.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-2.5 text-sm">
                        <span className="min-w-0 flex-1">
                          <span className="block font-bold text-ink">{it.label}</span>
                          {(it.ja || it.note) && (
                            <span className="block text-xs text-soft">
                              {it.ja && (
                                <span lang="ja" className="font-ja">
                                  {it.ja}
                                </span>
                              )}
                              {it.ja && it.note ? '・' : ''}
                              {it.note}
                            </span>
                          )}
                        </span>
                        {it.online && <span className="rounded-full bg-[#FFF4E0] px-2 py-0.5 text-[10px] font-bold text-[#A9783A]">需連網</span>}
                        <ExternalLink className="h-4 w-4 shrink-0 text-soft" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </Card>
            )
          })}
        </div>
      </section>
    </div>
  )
}
