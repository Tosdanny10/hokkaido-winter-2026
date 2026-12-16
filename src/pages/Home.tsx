import { ArrowRight, BedDouble, BookOpen, CalendarHeart, MapPin, Ticket, UtensilsCrossed } from 'lucide-react'
import { BookingBoard } from '../components/BookingBoard'
import { HeroScene, Illustration } from '../components/Illustration'
import { Countdown, NowNext } from '../components/TripStatus'
import { Card, Washi } from '../components/ui'
import { Weather } from '../components/Weather'
import { days } from '../data/itinerary'
import { href } from '../hooks/useHashRoute'
import { currentDayNo } from '../lib/time'

export function Home({ now }: { now: number }) {
  const todayNo = currentDayNo(now)
  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[2rem] border border-mist bg-white px-5 pb-6 pt-8 text-center shadow-card md:px-10 md:pt-12">
        <Washi className="left-6 top-3" />
        <Washi className="right-6 top-4 rotate-[5deg]" color="mist" />
        <p className="font-round text-[11px] font-bold tracking-[0.35em] text-soft md:text-xs">OUR WINTER JOURNEY</p>
        <h1 className="mt-2 text-ink">
          <span className="block font-round text-2xl font-extrabold tracking-[0.12em] text-rose md:text-4xl">Ting &amp; Pai</span>
          <span className="mt-1 block font-ja text-4xl font-bold tracking-wider md:text-6xl">北海道冬旅</span>
        </h1>
        <p className="mt-2 font-round text-sm font-bold tracking-[0.2em] text-soft md:text-base">2026.12.25 — 2026.12.28</p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-sm font-bold text-ink">
          <span className="rounded-full bg-sakura px-3 py-1">四天三夜・兩人旅行</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-ice px-3 py-1">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            定山溪、小樽、札幌
          </span>
        </div>
        <HeroScene className="mx-auto mt-6 w-full max-w-3xl" />
      </section>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Countdown now={now} />
        <NowNext now={now} compact />
      </div>

      {/* 每日行程卡片 */}
      <section aria-labelledby="days-title">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="font-round text-xs font-bold tracking-[0.3em] text-soft">ITINERARY</p>
            <h2 id="days-title" className="text-xl font-bold text-ink">
              四天的旅行手帳
            </h2>
          </div>
          <a href={href('itinerary')} className="inline-flex items-center gap-1 text-sm font-bold text-soft hover:text-ink">
            全部行程 <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {days.map((d, i) => (
            <a
              key={d.id}
              href={href('itinerary', d.id)}
              className={`group relative block overflow-hidden rounded-3xl border bg-white shadow-card transition hover:-translate-y-0.5 ${
                todayNo === d.no ? 'border-rose ring-2 ring-sakura' : 'border-mist'
              }`}
            >
              <div className={`flex h-36 items-center justify-center ${i % 2 === 0 ? 'bg-ice' : 'bg-sakura/70'}`}>
                <Illustration name={d.illustration} className="h-24 w-24 transition group-hover:scale-105" title={d.title} />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2">
                  <span className="font-round text-sm font-extrabold tracking-widest text-rose">DAY {String(d.no).padStart(2, '0')}</span>
                  <span className="text-xs font-bold text-soft">
                    {d.date.slice(5).replace('-', '/')}（{d.weekday.slice(-1)}）
                  </span>
                  {todayNo === d.no && <span className="ml-auto rounded-full bg-rose px-2 py-0.5 text-[11px] font-bold text-white">今天</span>}
                </div>
                <h3 className="mt-1 text-lg font-bold text-ink">{d.title}</h3>
                <p className="mt-1 flex flex-wrap gap-1 text-xs font-bold text-soft">
                  {d.areas.map((a) => (
                    <span key={a} className="rounded-full bg-frost px-2 py-0.5">
                      {a}
                    </span>
                  ))}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-ink/90">{d.summary}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <BookingBoard compact />

      <Weather />

      {/* 快速入口 */}
      <section aria-labelledby="quick-title">
        <h2 id="quick-title" className="mb-3 text-lg font-bold text-ink">
          旅行小抄
        </h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {[
            { to: href('transport'), label: '交通與票券', icon: Ticket },
            { to: href('hotels'), label: '住宿', icon: BedDouble },
            { to: href('food'), label: '美食指南', icon: UtensilsCrossed },
            { to: href('checklist'), label: '待辦事項', icon: CalendarHeart },
            { to: href('guide'), label: '旅遊資訊', icon: BookOpen },
          ].map((q) => (
            <Card key={q.label} className="p-0">
              <a href={q.to} className="flex items-center gap-2 px-4 py-4 text-sm font-bold text-ink">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ice">
                  <q.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                {q.label}
              </a>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
