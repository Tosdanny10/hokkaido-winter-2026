import { useState, type ReactNode } from 'react'
import {
  BedDouble,
  BookOpen,
  CalendarDays,
  CheckSquare,
  Home,
  Map,
  Menu,
  Snowflake,
  Ticket,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import { href, type RouteName } from '../hooks/useHashRoute'

const NAV: { name: RouteName; label: string; en: string; icon: typeof Home }[] = [
  { name: 'home', label: '首頁', en: 'Home', icon: Home },
  { name: 'itinerary', label: '行程', en: 'Itinerary', icon: CalendarDays },
  { name: 'transport', label: '票券', en: 'Tickets', icon: Ticket },
  { name: 'hotels', label: '住宿', en: 'Hotels', icon: BedDouble },
  { name: 'food', label: '美食', en: 'Food', icon: UtensilsCrossed },
  { name: 'map', label: '地圖', en: 'Map', icon: Map },
  { name: 'checklist', label: '待辦', en: 'Checklist', icon: CheckSquare },
  { name: 'guide', label: '旅遊資訊', en: 'Guide', icon: BookOpen },
]

const BOTTOM: RouteName[] = ['home', 'itinerary', 'transport', 'map', 'checklist']

export function Layout({
  route,
  snowOn,
  onToggleSnow,
  children,
}: {
  route: RouteName
  snowOn: boolean
  onToggleSnow: () => void
  children: ReactNode
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="relative z-10 min-h-dvh">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        跳到主要內容
      </a>
      {/* 頂部列 */}
      <header className="safe-top sticky top-0 z-30 border-b border-mist/70 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 md:h-16">
          <a href="#/" className="flex items-center gap-2 text-ink">
            <img src={`${import.meta.env.BASE_URL}icons/icon.svg`} alt="" className="h-8 w-8" width="32" height="32" />
            <span className="leading-tight">
              <span className="block font-ja text-[15px] font-bold">Ting &amp; Pai 北海道冬旅</span>
              <span className="hidden font-round text-[10px] font-bold tracking-[0.2em] text-soft sm:block">HOKKAIDO 2026</span>
            </span>
          </a>
          <nav className="ml-auto hidden lg:block" aria-label="主要導覽">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => {
                const active = n.name === route
                return (
                  <li key={n.name}>
                    <a
                      href={href(n.name)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold transition ${
                        active ? 'bg-ice text-ink' : 'text-soft hover:bg-frost hover:text-ink'
                      }`}
                    >
                      <n.icon className="h-4 w-4" aria-hidden="true" />
                      {n.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-2">
            <button
              type="button"
              onClick={onToggleSnow}
              aria-pressed={snowOn}
              aria-label={snowOn ? '關閉飄雪動畫' : '開啟飄雪動畫'}
              title={snowOn ? '關閉飄雪動畫' : '開啟飄雪動畫'}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
                snowOn ? 'border-mist bg-ice text-ink' : 'border-mist bg-white text-soft/60'
              }`}
            >
              <Snowflake className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-mist bg-white text-ink lg:hidden"
              aria-label="開啟所有頁面選單"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-mist bg-white/95 px-4 pb-4 pt-3 lg:hidden" aria-label="所有頁面">
            <ul className="grid grid-cols-4 gap-2">
              {NAV.map((n) => (
                <li key={n.name}>
                  <a
                    href={href(n.name)}
                    onClick={() => setMenuOpen(false)}
                    className={`flex flex-col items-center gap-1 rounded-2xl px-1 py-2.5 text-xs font-bold ${
                      n.name === route ? 'bg-ice text-ink' : 'bg-frost text-soft'
                    }`}
                  >
                    <n.icon className="h-5 w-5" aria-hidden="true" />
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main id="main" className="mx-auto max-w-6xl px-4 pb-28 pt-5 md:px-6 lg:pb-16">
        {children}
      </main>

      <footer className="mx-auto hidden max-w-6xl px-6 pb-10 text-center text-xs text-soft lg:block">
        Ting & Pai 北海道冬旅・OUR WINTER JOURNEY — HOKKAIDO 2026｜個人旅行手帳，資訊以各官方網站為準
      </footer>

      {/* 手機底部導覽列 */}
      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-mist bg-white/95 backdrop-blur-md lg:hidden" aria-label="底部導覽">
        <ul className="mx-auto grid max-w-lg grid-cols-5">
          {BOTTOM.map((name) => {
            const n = NAV.find((x) => x.name === name)!
            const active = name === route
            return (
              <li key={name}>
                <a
                  href={href(name)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex h-[58px] flex-col items-center justify-center gap-0.5 text-[11px] font-bold ${active ? 'text-ink' : 'text-soft'}`}
                >
                  <span className={`flex h-7 w-12 items-center justify-center rounded-full transition ${active ? 'bg-ice' : ''}`}>
                    <n.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {n.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
