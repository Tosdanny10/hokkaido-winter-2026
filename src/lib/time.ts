import { allItems, days } from '../data/itinerary'
import type { TZ } from '../data/types'

/** 台灣與日本皆無日光節約時間，使用固定時差 */
const OFFSET: Record<TZ, string> = { 'Asia/Taipei': '+08:00', 'Asia/Tokyo': '+09:00' }

export function toInstant(date: string, time: string, tz: TZ): number {
  return Date.parse(`${date}T${time}:00${OFFSET[tz]}`)
}

/** 倒數基準：台灣時間 2026/12/25 01:30 */
export const TRIP_START = toInstant('2026-12-25', '01:30', 'Asia/Taipei')
/** 旅程結束：台灣時間 2026/12/29 00:15 抵達家中 */
export const TRIP_END = toInstant('2026-12-29', '00:15', 'Asia/Taipei')

export const timedItems = allItems
  .map((it) => ({ ...it, at: toInstant(it.date, it.time, it.tz) }))
  .sort((a, b) => a.at - b.at)

export type TimedItem = (typeof timedItems)[number]

export function formatInTz(ms: number, tz: TZ, opts: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('zh-TW', { timeZone: tz, hour12: false, ...opts }).format(ms)
}

export function clockIn(ms: number, tz: TZ): string {
  return formatInTz(ms, tz, { hour: '2-digit', minute: '2-digit' })
}

export function dateKeyIn(ms: number, tz: TZ): string {
  // en-CA 輸出 YYYY-MM-DD
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(ms)
}

export type TripPhase = 'before' | 'during' | 'after'

export function tripPhase(now: number): TripPhase {
  if (now < TRIP_START) return 'before'
  if (now >= TRIP_END) return 'after'
  return 'during'
}

export function countdownParts(now: number) {
  // 以分鐘無條件進位，避免剛好整點時顯示 23 小時 59 分
  const total = Math.ceil(Math.max(0, TRIP_START - now) / 60_000)
  const days = Math.floor(total / 1440)
  const hours = Math.floor((total % 1440) / 60)
  const minutes = total % 60
  return { days, hours, minutes }
}

/** 依目前時間找出「現在」與「下一個」行程 */
export function currentAndNext(now: number): { current?: TimedItem; next?: TimedItem } {
  let current: TimedItem | undefined
  let next: TimedItem | undefined
  for (const it of timedItems) {
    if (it.at <= now) current = it
    else {
      next = it
      break
    }
  }
  if (now >= TRIP_END) return { current: undefined, next: undefined }
  return { current, next }
}

/** 旅行中的第幾天（依目前進行中的行程所屬日） */
export function currentDayNo(now: number): number | undefined {
  if (tripPhase(now) !== 'during') return undefined
  const { current } = currentAndNext(now)
  return current?.dayNo ?? 1
}

export function dayById(id: string) {
  return days.find((d) => d.id === id)
}

export const TZ_LABEL: Record<TZ, string> = { 'Asia/Taipei': '台灣時間', 'Asia/Tokyo': '日本時間' }
