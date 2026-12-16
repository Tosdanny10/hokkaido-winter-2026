import { useMemo, useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { BookingBoard } from '../components/BookingBoard'
import { Card, PageHeader } from '../components/ui'
import { checklist, checklistCategories, type ChecklistCategory } from '../data/checklist'
import { useLocalStorage } from '../hooks/useLocalStorage'

type Filter = 'all' | 'todo' | ChecklistCategory

export function Checklist() {
  // 只保存使用者「改過」的項目；沒改過的依 defaultDone
  const [overrides, setOverrides] = useLocalStorage<Record<string, boolean>>('checklist', {})
  const [filter, setFilter] = useState<Filter>('all')

  const isDone = (id: string, def: boolean) => (id in overrides ? overrides[id] : def)
  const doneCount = checklist.filter((c) => isDone(c.id, c.defaultDone)).length
  const pct = Math.round((doneCount / checklist.length) * 100)

  const shown = useMemo(
    () =>
      checklist.filter((c) => {
        if (filter === 'all') return true
        if (filter === 'todo') return !(c.id in overrides ? overrides[c.id] : c.defaultDone)
        return c.category === filter
      }),
    [filter, overrides],
  )

  const reset = () => {
    if (window.confirm('要把待辦事項重設為初始狀態嗎？')) setOverrides({})
  }

  return (
    <div>
      <PageHeader en="CHECKLIST" title="待辦事項">
        勾選狀態保存在這支手機的瀏覽器中（localStorage），不會上傳。
      </PageHeader>

      <Card className="mb-5 p-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-bold text-soft">完成率</p>
            <p className="font-round text-4xl font-extrabold text-ink">
              {pct}
              <span className="text-xl">%</span>
            </p>
          </div>
          <p className="text-sm font-bold text-soft">
            {doneCount} / {checklist.length} 項
          </p>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-ice" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="待辦完成率">
          <div className="h-full rounded-full bg-gradient-to-r from-sky to-rose transition-all" style={{ width: `${pct}%` }} />
        </div>
      </Card>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {(['all', 'todo', ...checklistCategories] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-bold ${filter === f ? 'border-rose/50 bg-sakura text-ink' : 'border-mist bg-white text-soft'}`}
          >
            {f === 'all' ? '全部' : f === 'todo' ? '未完成' : f}
          </button>
        ))}
        <button type="button" onClick={reset} className="ml-auto inline-flex items-center gap-1 rounded-full border border-mist bg-frost px-3.5 py-1.5 text-sm font-bold text-soft">
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> 重設
        </button>
      </div>

      <Card as="section" className="mb-6 p-2">
        <ul className="divide-y divide-dashed divide-mist">
          {shown.map((c) => {
            const done = isDone(c.id, c.defaultDone)
            return (
              <li key={c.id}>
                <label className="flex cursor-pointer items-center gap-3 rounded-2xl px-3 py-3 hover:bg-frost">
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    checked={done}
                    onChange={(e) => setOverrides((o) => ({ ...o, [c.id]: e.target.checked }))}
                  />
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 peer-focus-visible:ring-2 peer-focus-visible:ring-sky ${
                      done ? 'border-[#A7D3B9] bg-[#E6F4EC]' : 'border-mist bg-white'
                    }`}
                  >
                    {done && <Check className="h-4 w-4 text-[#4F8A6A]" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[15px] font-bold ${done ? 'text-soft line-through decoration-soft/50' : 'text-ink'}`}>{c.label}</span>
                    {c.note && <span className="block text-xs text-soft">{c.note}</span>}
                  </span>
                  <span className="shrink-0 rounded-full bg-ice px-2 py-0.5 text-[11px] font-bold text-soft">{c.category}</span>
                </label>
              </li>
            )
          })}
          {shown.length === 0 && <li className="px-3 py-6 text-center text-sm text-soft">這個分類都完成了！</li>}
        </ul>
      </Card>

      <BookingBoard />
    </div>
  )
}
