// 由 public/icons/icon.svg 產生 PWA / Apple Touch Icon（PNG）
import sharp from 'sharp'
import { readFileSync } from 'node:fs'
const svg = readFileSync('public/icons/icon.svg')
const out = [
  ['public/icons/icon-192.png', 192, 0],
  ['public/icons/icon-512.png', 512, 0],
  ['public/icons/apple-touch-icon.png', 180, 0],
  ['public/icons/maskable-512.png', 512, 56],
]
for (const [file, size, pad] of out) {
  const inner = size - pad * 2
  const img = await sharp(svg, { density: 300 }).resize(inner, inner).png().toBuffer()
  await sharp({ create: { width: size, height: size, channels: 4, background: '#FFFFFF' } })
    .composite([{ input: img, left: pad, top: pad }])
    .flatten({ background: '#FFFFFF' })
    .png()
    .toFile(file)
  console.log('wrote', file)
}
