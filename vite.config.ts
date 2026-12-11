import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages 專案網址為 https://<user>.github.io/<repo>/ ，因此 base 需為 /<repo>/
// 可用環境變數 BASE_PATH 覆寫（例如自訂網域時設為 /）
const base = process.env.BASE_PATH ?? '/hokkaido-winter-2026/'
const buildId = new Date().toISOString()

export default defineConfig({
  base,
  define: {
    __BUILD_ID__: JSON.stringify(buildId),
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['icons/*.png', 'icons/*.svg'],
      manifest: false, // 使用 public/manifest.webmanifest
      workbox: {
        cacheId: 'hokkaido-winter-2026',
        globPatterns: ['**/*.{js,css,html,svg,png,webp,avif,webmanifest}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        runtimeCaching: [
          {
            // 字型：第一次載入後保存在本機
            urlPattern: ({ url }) => url.pathname.endsWith('.woff2'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'hw26-fonts',
              expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 60 },
            },
          },
          {
            // 天氣：優先抓最新資料，離線時顯示最後一次的結果（畫面會顯示更新時間）
            urlPattern: ({ url }) => url.hostname === 'api.open-meteo.com',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'hw26-weather',
              networkTimeoutSeconds: 6,
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 3 },
            },
          },
        ],
      },
    }),
  ],
})
