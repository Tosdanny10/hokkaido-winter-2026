import type { ReactNode } from 'react'
import { ExternalLink, MapPin, Navigation, Star, Ticket } from 'lucide-react'
import type { BookingStatus, TimeKind } from '../data/types'

export function Card({ children, className = '', as: Tag = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'section' | 'article' | 'li' }) {
  return <Tag className={`relative rounded-3xl border border-mist bg-white/95 shadow-card ${className}`}>{children}</Tag>
}

/** 紙膠帶裝飾 */
export function Washi({ className = '', color = 'sakura' }: { className?: string; color?: 'sakura' | 'mist' | 'ice' }) {
  const bg = color === 'sakura' ? 'bg-sakura/90' : color === 'mist' ? 'bg-mist/90' : 'bg-ice'
  return (
    <span
      aria-hidden="true"
      className={`washi pointer-events-none absolute h-5 w-20 rotate-[-4deg] rounded-sm ${bg} ${className}`}
    />
  )
}

export function PageHeader({ en, title, children }: { en: string; title: string; children?: ReactNode }) {
  return (
    <header className="mb-6 pt-2 text-center md:mb-8">
      <p className="font-round text-xs font-bold tracking-[0.3em] text-soft">{en}</p>
      <h1 className="mt-1 text-2xl font-bold text-ink md:text-3xl">{title}</h1>
      <div className="mx-auto mt-2 flex items-center justify-center gap-2 text-sky" aria-hidden="true">
        <span className="h-px w-8 bg-mist" />❄<span className="h-px w-8 bg-mist" />
      </div>
      {children && <div className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-soft">{children}</div>}
    </header>
  )
}

const KIND: Record<TimeKind, { label: string; cls: string }> = {
  booked: { label: '已購票・確定班次', cls: 'bg-sakura text-[#B0607A] border-[#F4C6D3]' },
  ticket: { label: '已購票・依電子票券', cls: 'bg-sakura text-[#B0607A] border-[#F4C6D3]' },
  reserved: { label: '已訂位・確定時間', cls: 'bg-[#E6F4EC] text-[#4F8A6A] border-[#CBE6D6]' },
  flight: { label: '航班表定時刻', cls: 'bg-ice text-ink border-mist' },
  planned: { label: '規劃時段', cls: 'bg-frost text-soft border-mist' },
  approx: { label: '約略時間', cls: 'bg-frost text-soft border-mist border-dashed' },
}

export function TimeKindBadge({ kind }: { kind: TimeKind }) {
  const k = KIND[kind]
  return <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-bold ${k.cls}`}>{k.label}</span>
}

const BOOK: Record<BookingStatus, { label: string; cls: string }> = {
  confirmed: { label: '已確認', cls: 'bg-[#E6F4EC] text-[#4F8A6A] border-[#CBE6D6]' },
  pending: { label: '待確認', cls: 'bg-[#FFF4E0] text-[#A9783A] border-[#F3DDB5]' },
  check: { label: '需確認', cls: 'bg-[#FFF4E0] text-[#A9783A] border-[#F3DDB5]' },
  cancel: { label: '待取消', cls: 'bg-[#FDECEC] text-[#B4545C] border-[#F5C9CC]' },
  free: { label: '不需預約', cls: 'bg-frost text-soft border-mist' },
}

export function BookingBadge({ status }: { status: BookingStatus }) {
  const b = BOOK[status]
  return <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-bold ${b.cls}`}>{b.label}</span>
}

type BtnKind = 'map' | 'nav' | 'web' | 'ticket' | 'tabelog'
const BTN_ICON: Record<BtnKind, typeof MapPin> = { map: MapPin, nav: Navigation, web: ExternalLink, ticket: Ticket, tabelog: Star }

export function LinkButton({ href, kind = 'web', children, primary = false }: { href: string; kind?: BtnKind; children: ReactNode; primary?: boolean }) {
  const Icon = BTN_ICON[kind]
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13px] font-bold transition active:scale-[0.97] ${
        primary ? 'border-[#F4C6D3] bg-sakura text-[#A2566F] hover:bg-[#F9D6E1]' : 'border-mist bg-frost text-ink hover:bg-ice'
      }`}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </a>
  )
}

export function Pill({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`inline-flex items-center gap-1 rounded-full bg-ice px-2.5 py-1 text-xs font-bold text-ink ${className}`}>{children}</span>
}
