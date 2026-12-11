import { useEffect, useState } from 'react'

/** 讀取目前時間；開發測試可用網址參數 ?now=2026-12-26T11:00:00+09:00 模擬 */
function overrideNow(): number | undefined {
  try {
    const q = new URLSearchParams(window.location.search).get('now')
    if (!q) return undefined
    const t = Date.parse(q)
    return Number.isNaN(t) ? undefined : t
  } catch {
    return undefined
  }
}

export function useNow(intervalMs = 30_000): number {
  const [offset] = useState(() => {
    const o = overrideNow()
    return o === undefined ? 0 : o - Date.now()
  })
  const [now, setNow] = useState(() => Date.now() + offset)
  useEffect(() => {
    const tick = () => setNow(Date.now() + offset)
    const id = window.setInterval(tick, intervalMs)
    const onVis = () => {
      if (!document.hidden) tick()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [intervalMs, offset])
  return now
}
