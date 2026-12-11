import { useCallback, useEffect, useState } from 'react'

const PREFIX = 'hw26:'

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(PREFIX + key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

/** localStorage 狀態；跨分頁與同頁不同元件之間同步 */
export function useLocalStorage<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => read(key, fallback))

  useEffect(() => {
    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail
      if (detail === key) setValue(read(key, fallback))
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === PREFIX + key) setValue(read(key, fallback))
    }
    window.addEventListener('hw26-storage', onSync)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener('hw26-storage', onSync)
      window.removeEventListener('storage', onStorage)
    }
    // fallback 為初始值，不需要追蹤
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const v = typeof next === 'function' ? (next as (p: T) => T)(prev) : next
        try {
          window.localStorage.setItem(PREFIX + key, JSON.stringify(v))
        } catch {
          /* 私密瀏覽或空間不足時僅保留在記憶體 */
        }
        queueMicrotask(() => window.dispatchEvent(new CustomEvent('hw26-storage', { detail: key })))
        return v
      })
    },
    [key],
  )

  return [value, update] as const
}
