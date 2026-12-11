import { registerSW } from 'virtual:pwa-register'

/**
 * Service Worker 註冊：
 * - 新版本部署後自動啟用（skipWaiting + clientsClaim）並重新載入，避免讀到舊行程
 * - 每 30 分鐘及回到前景時檢查更新
 */
export function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || import.meta.env.DEV) return
  const update = registerSW({
    immediate: true,
    onRegisteredSW(_url, reg) {
      if (!reg) return
      const check = () => {
        if (navigator.onLine) void reg.update()
      }
      window.setInterval(check, 30 * 60 * 1000)
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) check()
      })
    },
  })
  void update
  console.info(`[hw26] build ${__BUILD_ID__}`)
}
