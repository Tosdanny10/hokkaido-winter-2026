import { Component, type ErrorInfo, type ReactNode } from 'react'

/**
 * 錯誤邊界：任何一個區塊出錯時只影響該區塊，
 * 不會讓整個網站變成空白頁。
 */
export class ErrorBoundary extends Component<{ children: ReactNode; label?: string; resetKey?: string }, { error: Error | null }> {
  state = { error: null as Error | null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[hw26] 區塊發生錯誤', this.props.label, error, info.componentStack)
  }

  componentDidUpdate(prev: { resetKey?: string }) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null })
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div role="alert" className="rounded-3xl border border-[#F3DDB5] bg-[#FFFBF3] p-4 text-sm text-ink">
        <p className="font-bold">{this.props.label ?? '這個區塊'}暫時無法顯示</p>
        <p className="mt-1 text-soft">其他內容仍可正常使用。可以重新整理頁面再試一次。</p>
        <button
          type="button"
          onClick={() => this.setState({ error: null })}
          className="mt-2 rounded-full border border-mist bg-white px-3 py-1.5 text-xs font-bold text-ink"
        >
          再試一次
        </button>
      </div>
    )
  }
}
