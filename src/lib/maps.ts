import { getPlace } from '../data/places'
import type { TravelMode } from '../data/types'

export function mapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export function mapsDirUrl(origin: string, destination: string, mode: TravelMode): string {
  return (
    'https://www.google.com/maps/dir/?api=1' +
    `&origin=${encodeURIComponent(origin)}` +
    `&destination=${encodeURIComponent(destination)}` +
    `&travelmode=${mode}`
  )
}

export function placeSearchUrl(placeId?: string): string | undefined {
  const p = getPlace(placeId)
  return p ? mapsSearchUrl(p.query) : undefined
}

export function placeDirUrl(fromId: string | undefined, toId: string | undefined, mode: TravelMode): string | undefined {
  const a = getPlace(fromId)
  const b = getPlace(toId)
  if (!a || !b || a.id === b.id) return undefined
  return mapsDirUrl(a.query, b.query, mode)
}

/**
 * 整日路線總覽。
 * 指定 mode（全程步行或全程包車）時使用 api=1 + waypoints；
 * 混合交通的日子 Google Maps 大眾運輸不支援中途點，改用多站點路線網址，交通方式由使用者在 App 內切換。
 */
export function dayOverviewUrl(placeIds: string[], mode?: TravelMode): string {
  const qs = placeIds.map((id) => getPlace(id)?.query).filter((q): q is string => Boolean(q))
  if (qs.length < 2) return mapsSearchUrl(qs[0] ?? '北海道')
  if (mode === 'walking' || mode === 'driving') {
    const origin = qs[0]
    const destination = qs[qs.length - 1]
    const waypoints = qs.slice(1, -1).join('|')
    return (
      'https://www.google.com/maps/dir/?api=1' +
      `&origin=${encodeURIComponent(origin)}` +
      `&destination=${encodeURIComponent(destination)}` +
      (waypoints ? `&waypoints=${encodeURIComponent(waypoints)}` : '') +
      `&travelmode=${mode}`
    )
  }
  return 'https://www.google.com/maps/dir/' + qs.map((q) => encodeURIComponent(q)).join('/') + '/'
}
