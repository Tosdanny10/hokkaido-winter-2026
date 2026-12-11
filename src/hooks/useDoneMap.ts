import { useLocalStorage } from './useLocalStorage'

/** 行程項目的完成狀態（保存在本機） */
export function useDoneMap() {
  return useLocalStorage<Record<string, boolean>>('itinerary-done', {})
}
