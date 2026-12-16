import { ClipboardCheck } from 'lucide-react'
import { BOOKING_GROUPS, bookings } from '../data/bookings'
import { href } from '../hooks/useHashRoute'
import { BookingBadge, Card } from './ui'

/** 餐廳及交通預訂進度 */
export function BookingBoard({ compact = false }: { compact?: boolean }) {
  return (
    <Card as="section" className="p-4 md:p-5">
      <div className="flex items-center gap-2">
        <ClipboardCheck className="h-5 w-5 text-ink" aria-hidden="true" />
        <h2 className="font-bold text-ink">預訂進度</h2>
        <span className="ml-auto text-xs font-bold text-soft">
          已確認 {bookings.filter((b) => b.status === 'confirmed').length} / 待確認 {bookings.filter((b) => b.status === 'pending').length}
        </span>
      </div>
      <div className={`mt-3 grid gap-3 ${compact ? 'md:grid-cols-2' : 'md:grid-cols-2'}`}>
        {BOOKING_GROUPS.map((g) => {
          const list = bookings.filter((b) => b.status === g.status)
          if (!list.length) return null
          return (
            <div key={g.status} className="rounded-2xl bg-frost/70 p-3">
              <div className="mb-1.5 flex items-center gap-2">
                <BookingBadge status={g.status} />
                <span className="text-xs font-bold text-soft">{list.length} 項</span>
              </div>
              <ul className="space-y-1">
                {list.map((b) => (
                  <li key={b.id}>
                    <a href={b.dayId ? href('itinerary', b.dayId) : undefined} className="block rounded-xl bg-white px-3 py-2 text-[13px] hover:bg-ice">
                      <span className="block font-bold text-ink">{b.label}</span>
                      <span className="block text-xs text-soft">{b.detail}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
      <p className="mt-3 text-[11px] text-soft">依確認信與行前資料整理；不含訂位編號、姓名、聯絡方式與金額。</p>
    </Card>
  )
}
