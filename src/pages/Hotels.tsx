import { CheckCircle2, Info, MapPinned, Moon, TrainFront } from 'lucide-react'
import { Illustration } from '../components/Illustration'
import { BookingBadge, Card, LinkButton, PageHeader, Pill, Washi } from '../components/ui'
import { hotels } from '../data/hotels'
import { getPlace } from '../data/places'
import { mapsSearchUrl } from '../lib/maps'

export function Hotels() {
  return (
    <div>
      <PageHeader en="HOTELS" title="住宿">
        三晚住宿皆已預訂。訂房代號與付款資訊請在訂房平台查看，本網站不保存。
      </PageHeader>
      <div className="grid gap-6 lg:grid-cols-2">
        {hotels.map((h, i) => {
          const place = getPlace(h.placeId)
          return (
            <Card key={h.id} as="article" className="overflow-hidden">
              <Washi className="right-6 top-2 z-10" color={i === 0 ? 'sakura' : 'mist'} />
              <div className={`flex h-40 items-center justify-center ${i === 0 ? 'bg-ice' : 'bg-sakura/60'}`}>
                <Illustration name={i === 0 ? 'onsen' : 'hotel'} className="h-28 w-28" title={h.name} />
              </div>
              <div className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <BookingBadge status="confirmed" />
                  <Pill>
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    {h.nights}
                  </Pill>
                </div>
                <h2 className="mt-2 text-xl font-bold text-ink">{h.name}</h2>
                <p lang="ja" className="font-ja text-sm text-soft">
                  {h.ja}
                </p>
                <p className="mt-1 flex items-start gap-1 text-[13px] text-soft">
                  <MapPinned className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span lang="ja">{h.address}</span>
                </p>

                <h3 className="mt-4 flex items-center gap-1.5 text-sm font-bold text-ink">
                  <TrainFront className="h-4 w-4" aria-hidden="true" /> 交通方式
                </h3>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-ink">
                  {h.access.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>

                <h3 className="mt-4 flex items-center gap-1.5 text-sm font-bold text-ink">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> 特色
                </h3>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {h.features.map((f) => (
                    <Pill key={f}>{f}</Pill>
                  ))}
                </div>

                <h3 className="mt-4 flex items-center gap-1.5 text-sm font-bold text-ink">
                  <Info className="h-4 w-4" aria-hidden="true" /> 注意事項
                </h3>
                <ul className="mt-1 space-y-1 rounded-2xl bg-frost p-3 text-[13px] leading-relaxed text-ink">
                  {h.notes.map((n) => (
                    <li key={n}>・{n}</li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  <LinkButton href={h.url} primary>
                    官方網站
                  </LinkButton>
                  {place && (
                    <LinkButton href={mapsSearchUrl(place.query)} kind="map">
                      Google Maps
                    </LinkButton>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
