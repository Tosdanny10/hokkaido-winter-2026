import { useEffect, useState } from 'react'

export type RouteName = 'home' | 'itinerary' | 'transport' | 'hotels' | 'food' | 'map' | 'checklist' | 'guide'

export interface Route {
  name: RouteName
  param?: string
}

const NAMES: RouteName[] = ['home', 'itinerary', 'transport', 'hotels', 'food', 'map', 'checklist', 'guide']

function parse(hash: string): Route {
  const [, seg = '', param] = hash.replace(/^#/, '').split('/')
  const name = (NAMES as string[]).includes(seg) ? (seg as RouteName) : 'home'
  return { name, param: param || undefined }
}

export function href(name: RouteName, param?: string): string {
  if (name === 'home') return '#/'
  return `#/${name}${param ? `/${param}` : ''}`
}

/** Hash Router：避免 GitHub Pages 重新整理子頁面時出現 404 */
export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash))
  useEffect(() => {
    const onChange = () => {
      setRoute(parse(window.location.hash))
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
