import { useEffect, useRef } from 'react'

interface Flake {
  x: number
  y: number
  r: number
  vy: number
  drift: number
  phase: number
  alpha: number
}

/** 模組層級旗標：確保整個網站同時只會有一個動畫實例 */
let activeInstance = 0

/**
 * 飄雪動畫（Canvas）。
 * - 覆蓋整個頁面（頂部列與底部導覽列除外），pointer-events: none，不會擋住點擊
 * - 手機自動減少粒子並限制 30fps；分頁隱藏時暫停
 * - 由 App 根層只掛載一次，切換頁面不會重複建立
 */
export function SnowCanvas({ enabled }: { enabled: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!enabled || !canvas) return
    const myId = ++activeInstance
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const isSmall = window.matchMedia('(max-width: 767px)').matches
    const lowPower = isSmall || (navigator.hardwareConcurrency ?? 8) <= 4
    const dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2)
    const frameInterval = lowPower ? 1000 / 30 : 1000 / 60

    let w = 0
    let h = 0
    let flakes: Flake[] = []
    let raf = 0
    let last = 0

    const count = () => {
      const area = (w * h) / 10000
      return Math.round(Math.min(isSmall ? 36 : 90, Math.max(18, area * (isSmall ? 0.9 : 0.6))))
    }

    const make = (randomY: boolean): Flake => ({
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -8,
      r: 1.2 + Math.random() * 2.8,
      vy: 0.25 + Math.random() * 0.7,
      drift: 0.3 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.3 + Math.random() * 0.45,
    })

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = count()
      if (flakes.length > n) flakes = flakes.slice(0, n)
      while (flakes.length < n) flakes.push(make(true))
    }

    const draw = (t: number) => {
      raf = requestAnimationFrame(draw)
      if (t - last < frameInterval) return
      const dt = Math.min(3, (t - last) / 16.67)
      last = t
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        f.phase += 0.012 * dt
        f.y += f.vy * dt
        f.x += Math.sin(f.phase) * f.drift * 0.35 * dt
        if (f.y > h + 8) Object.assign(f, make(false))
        if (f.x < -8) f.x = w + 8
        if (f.x > w + 8) f.x = -8
        ctx.beginPath()
        ctx.fillStyle = `rgba(156, 200, 230, ${f.alpha})`
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
        if (f.r > 2.6) {
          ctx.beginPath()
          ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha * 0.9})`
          ctx.arc(f.x - f.r * 0.25, f.y - f.r * 0.25, f.r * 0.4, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const start = () => {
      if (!raf && myId === activeInstance) raf = requestAnimationFrame(draw)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const onVis = () => (document.hidden ? stop() : start())

    resize()
    start()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      stop()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
      ctx.clearRect(0, 0, w, h)
    }
  }, [enabled])

  if (!enabled) return null
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[25]" data-testid="snow" />
}
