import type { ReactElement } from 'react'
import type { IllustrationKey } from '../data/types'

/** 原創手帳風插圖（全部為本專案自繪 SVG，無第三方素材） */
const INK = '#526779'
const MIST = '#D5E8F5'
const ICE = '#EAF6FF'
const SAKURA = '#FCE4EC'
const ROSE = '#E8A0B4'
const SKY = '#9CC8E6'
const CREAM = '#FBEBD3'
const PINE = '#B9DCCF'
const RED = '#E8848F'

const s = { stroke: INK, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' } as const

const art: Record<IllustrationKey, ReactElement> = {
  snowman: (
    <g {...s}>
      <circle cx="32" cy="44" r="13" fill="#fff" />
      <circle cx="32" cy="24" r="9" fill="#fff" />
      <path d="M24 17h16M27 17v-6h10v6" fill={MIST} />
      <circle cx="29" cy="23" r="0.8" fill={INK} />
      <circle cx="35" cy="23" r="0.8" fill={INK} />
      <path d="M32 26l4 1-4 1" fill={CREAM} stroke={RED} />
      <circle cx="27" cy="27" r="1.6" fill={SAKURA} stroke="none" />
      <circle cx="37" cy="27" r="1.6" fill={SAKURA} stroke="none" />
      <path d="M24 33c4 3 12 3 16 0" stroke={ROSE} strokeWidth="3" />
      <path d="M19 40l-7-5M45 40l7-5" />
    </g>
  ),
  snowflake: (
    <g {...s} stroke={SKY}>
      <path d="M32 10v44M13 21l38 22M13 43l38-22" />
      <path d="M27 14l5 5 5-5M27 50l5-5 5 5M14 28l7-1-2-6M50 36l-7 1 2 6M14 36l7 1-2 6M50 28l-7-1 2-6" />
    </g>
  ),
  torii: (
    <g {...s}>
      <path d="M10 18c8 2 36 2 44 0l-2 6H12z" fill={RED} />
      <path d="M15 30h34" />
      <path d="M20 24v30M44 24v30" strokeWidth="3" stroke={RED} />
      <path d="M32 24v6" />
      <path d="M8 56h48" stroke={MIST} strokeWidth="3" />
      <path d="M11 17c3-3 6-3 8 0M45 17c3-3 6-3 8 0" stroke="#fff" />
    </g>
  ),
  onsen: (
    <g {...s}>
      <path d="M12 40c0 8 9 14 20 14s20-6 20-14z" fill={ICE} />
      <path d="M12 40h40" />
      <path d="M24 32c-4-4 4-6 0-11M32 32c-4-4 4-6 0-11M40 32c-4-4 4-6 0-11" stroke={ROSE} />
      <circle cx="26" cy="46" r="1.5" fill={SKY} stroke="none" />
      <circle cx="38" cy="47" r="1.5" fill={SKY} stroke="none" />
    </g>
  ),
  train: (
    <g {...s}>
      <rect x="14" y="14" width="36" height="32" rx="8" fill={ICE} />
      <rect x="19" y="20" width="26" height="11" rx="3" fill="#fff" />
      <path d="M14 36h36" stroke={SKY} strokeWidth="3" />
      <circle cx="22" cy="40" r="2" fill={CREAM} />
      <circle cx="42" cy="40" r="2" fill={CREAM} />
      <path d="M22 46l-4 8M42 46l4 8M16 54h32" />
    </g>
  ),
  plane: (
    <g {...s}>
      <path d="M8 36l46-14c3-1 5 3 2 5L18 44z" fill="#fff" />
      <path d="M26 31l-6-12 6-2 12 10M28 40l2 12 5-1 2-14" fill={MIST} />
      <path d="M10 36l-2-8 5-1 5 6" fill={SAKURA} />
      <circle cx="40" cy="28" r="1.3" fill={SKY} stroke="none" />
      <circle cx="45" cy="26.5" r="1.3" fill={SKY} stroke="none" />
    </g>
  ),
  tree: (
    <g {...s}>
      <path d="M32 8l12 16h-6l10 13h-7l11 13H12l11-13h-7l10-13h-6z" fill={PINE} />
      <path d="M29 50h6v7h-6z" fill={CREAM} />
      <path d="M32 4l1.5 3 3 .4-2.2 2 .6 3-2.9-1.5-2.9 1.5.6-3-2.2-2 3-.4z" fill="#FFE29A" />
      <circle cx="27" cy="30" r="2" fill={RED} stroke="none" />
      <circle cx="37" cy="40" r="2" fill={SKY} stroke="none" />
      <circle cx="25" cy="45" r="2" fill={ROSE} stroke="none" />
      <path d="M22 24c4 2 14 2 18 0M18 37c6 3 22 3 28 0" stroke="#fff" />
    </g>
  ),
  fox: (
    <g {...s}>
      <path d="M44 46c10-2 14-12 8-18-2 8-8 10-12 12" fill="#fff" />
      <path d="M18 26l-4-14 12 8M46 26l4-14-12 8" fill={CREAM} />
      <path d="M14 30c0-6 8-10 18-10s18 4 18 10c0 10-8 18-18 18S14 40 14 30z" fill="#fff" />
      <path d="M32 40l-3 3h6z" fill={INK} />
      <path d="M24 31l2 1M40 31l-2 1" />
      <circle cx="21" cy="37" r="2" fill={SAKURA} stroke="none" />
      <circle cx="43" cy="37" r="2" fill={SAKURA} stroke="none" />
      <path d="M22 48h20v6H22z" fill={MIST} />
    </g>
  ),
  musicbox: (
    <g {...s}>
      <rect x="12" y="30" width="40" height="22" rx="4" fill={SAKURA} />
      <path d="M12 30l6-10h28l6 10" fill="#fff" />
      <path d="M32 20v-8" />
      <path d="M26 12h12" stroke={ROSE} strokeWidth="3" />
      <path d="M52 40h6M58 37v6" />
      <path d="M20 40c4-3 8 3 12 0s8 3 12 0" stroke="#fff" />
      <path d="M46 10v8a2.5 2.5 0 1 1-2-2.4M46 10l6-2" stroke={SKY} />
    </g>
  ),
  coffee: (
    <g {...s}>
      <path d="M14 26h30v14c0 8-6 14-15 14s-15-6-15-14z" fill="#fff" />
      <path d="M44 30h4a6 6 0 0 1 0 12h-5" />
      <path d="M18 30h22" stroke={CREAM} strokeWidth="5" />
      <path d="M24 20c-3-3 3-5 0-9M32 20c-3-3 3-5 0-9" stroke={MIST} />
      <path d="M24 42c2 2 8 2 10 0" stroke={ROSE} />
      <path d="M10 56h40" stroke={MIST} strokeWidth="3" />
    </g>
  ),
  suitcase: (
    <g {...s}>
      <rect x="14" y="20" width="36" height="32" rx="6" fill={MIST} />
      <path d="M26 20v-6h12v6" />
      <path d="M14 30h36" stroke="#fff" strokeWidth="3" />
      <circle cx="24" cy="40" r="4" fill={SAKURA} />
      <path d="M38 36l4 4-4 4" stroke={SKY} />
      <path d="M20 52v4M44 52v4" />
    </g>
  ),
  mountain: (
    <g {...s}>
      <path d="M4 52l18-28 10 14 8-10 20 24z" fill={ICE} />
      <path d="M17 32l5-8 5 7-4-1-3 3zM36 32l4-4 5 6-4-1z" fill="#fff" />
      <circle cx="48" cy="14" r="5" fill={CREAM} />
      <path d="M4 52h56" />
    </g>
  ),
  bus: (
    <g {...s}>
      <rect x="10" y="16" width="44" height="30" rx="7" fill="#fff" />
      <rect x="15" y="21" width="34" height="10" rx="2" fill={ICE} />
      <path d="M10 37h44" stroke={PINE} strokeWidth="4" />
      <circle cx="21" cy="47" r="4" fill={MIST} />
      <circle cx="43" cy="47" r="4" fill={MIST} />
      <path d="M28 12h8" />
      <circle cx="32" cy="12" r="0" />
    </g>
  ),
  car: (
    <g {...s}>
      <path d="M10 42v-6l6-12h32l6 12v6z" fill={MIST} />
      <path d="M19 26l-4 9h34l-4-9z" fill="#fff" />
      <circle cx="20" cy="44" r="5" fill="#fff" />
      <circle cx="44" cy="44" r="5" fill="#fff" />
      <circle cx="13" cy="38" r="1.5" fill={CREAM} stroke="none" />
    </g>
  ),
  ramen: (
    <g {...s}>
      <path d="M10 32h44c0 12-10 20-22 20S10 44 10 32z" fill="#fff" />
      <path d="M10 32h44" />
      <path d="M18 32c2-4 6-4 8 0M30 32c2-4 6-4 8 0" stroke={CREAM} strokeWidth="3" />
      <circle cx="42" cy="29" r="4" fill={CREAM} />
      <path d="M40 8L24 28M48 10L30 28" />
      <path d="M20 40h24" stroke={RED} strokeDasharray="3 3" />
    </g>
  ),
  sushi: (
    <g {...s}>
      <rect x="12" y="34" width="40" height="14" rx="7" fill="#fff" />
      <path d="M10 34c4-8 40-8 44 0-6 3-38 3-44 0z" fill="#F7B9A6" />
      <path d="M20 31l4 2M30 30l4 2M40 30l4 2" stroke="#fff" />
      <path d="M30 34h4v14h-4z" fill={INK} stroke="none" opacity="0.7" />
      <path d="M8 54h48" stroke={MIST} strokeWidth="3" />
    </g>
  ),
  bowl: (
    <g {...s}>
      <path d="M10 30h44c0 12-10 22-22 22S10 42 10 30z" fill={SAKURA} />
      <path d="M14 30c2-6 8-8 18-8s16 2 18 8" fill="#fff" />
      <path d="M24 52h16" />
      <path d="M42 8L30 26M50 10L36 26" />
      <path d="M18 40c4 2 8-2 12 0s8-2 12 0" stroke="#fff" />
    </g>
  ),
  bridge: (
    <g {...s}>
      <path d="M6 40c8-12 44-12 52 0" fill="none" stroke={RED} strokeWidth="3" />
      <path d="M6 40h52" />
      <path d="M14 33v7M24 30v10M32 29v11M40 30v10M50 33v7" />
      <path d="M4 50c6-3 10 3 16 0s10 3 16 0 10 3 16 0 6 2 8 1" stroke={SKY} />
      <path d="M4 56c6-3 10 3 16 0s10 3 16 0 10 3 16 0" stroke={MIST} />
    </g>
  ),
  shopping: (
    <g {...s}>
      <path d="M14 22h36l-3 32H17z" fill={SAKURA} />
      <path d="M24 26v-6a8 8 0 0 1 16 0v6" />
      <path d="M26 38l6 6 6-6" stroke="#fff" />
      <circle cx="32" cy="34" r="3" fill="#fff" stroke={ROSE} />
    </g>
  ),
  hotel: (
    <g {...s}>
      <path d="M8 28L32 12l24 16" fill={MIST} />
      <path d="M6 28h52" />
      <rect x="12" y="28" width="40" height="24" fill="#fff" />
      <path d="M12 36h40" stroke={CREAM} />
      <rect x="27" y="40" width="10" height="12" fill={CREAM} />
      <path d="M17 42h5M42 42h5" stroke={SKY} />
      <path d="M44 14c-2-3 2-4 0-7M50 18c-2-3 2-4 0-7" stroke={ROSE} />
      <path d="M8 26c8-1 14-4 24-13 10 9 16 12 24 13" stroke="#fff" />
    </g>
  ),
  canal: (
    <g {...s}>
      <path d="M8 34h20V20l6-6 6 6v14h16" fill="none" />
      <rect x="28" y="20" width="12" height="14" fill={CREAM} />
      <rect x="10" y="24" width="14" height="10" fill={SAKURA} />
      <rect x="44" y="24" width="12" height="10" fill={MIST} />
      <path d="M6 40c6-3 10 3 16 0s10 3 16 0 10 3 16 0 6 2 8 1" stroke={SKY} />
      <path d="M6 48c6-3 10 3 16 0s10 3 16 0 10 3 16 0" stroke={MIST} />
      <path d="M17 14v20" />
      <circle cx="17" cy="12" r="3" fill="#FFE29A" />
    </g>
  ),
  glass: (
    <g {...s}>
      <path d="M22 10h20l-3 18a7 7 0 0 1-14 0z" fill={ICE} />
      <path d="M32 35v13M24 52h16" />
      <path d="M26 18h12" stroke={SKY} />
      <circle cx="46" cy="44" r="6" fill={SAKURA} />
      <path d="M46 38v-4" />
    </g>
  ),
  cake: (
    <g {...s}>
      <path d="M12 46V30l28-12 12 12v16z" fill="#FFF6E0" />
      <path d="M12 30h40" />
      <path d="M12 38h40" stroke={CREAM} strokeWidth="3" />
      <path d="M12 46h40" />
      <circle cx="40" cy="14" r="4" fill={RED} />
      <path d="M40 10c0-3 2-4 4-4" stroke={PINE} />
      <path d="M8 52h48" stroke={MIST} strokeWidth="3" />
    </g>
  ),
  meat: (
    <g {...s}>
      <path d="M8 44h48l-4 8H12z" fill={MIST} />
      <path d="M12 44l4-16h32l4 16" fill="none" />
      <path d="M16 36h32" />
      <path d="M20 30c4-4 10-4 14 0s10 4 12 0" fill="#F2A7A0" />
      <path d="M24 31c2 1 6 1 8 0" stroke="#fff" />
      <path d="M24 22c-3-3 3-5 0-9M36 22c-3-3 3-5 0-9" stroke={ROSE} />
    </g>
  ),
  subway: (
    <g {...s}>
      <rect x="14" y="12" width="36" height="36" rx="10" fill="#fff" />
      <rect x="20" y="18" width="24" height="12" rx="3" fill={ICE} />
      <path d="M14 36h36" stroke="#7CC59A" strokeWidth="3" />
      <circle cx="23" cy="41" r="2" />
      <circle cx="41" cy="41" r="2" />
      <path d="M22 48l-5 7M42 48l5 7" />
    </g>
  ),
  park: (
    <g {...s}>
      <path d="M8 50c10-6 38-6 48 0" fill={ICE} />
      <path d="M20 46V30" />
      <circle cx="20" cy="24" r="9" fill="#fff" />
      <path d="M44 46V34" />
      <path d="M44 14l9 14h-18z" fill={PINE} />
      <path d="M30 46h10l-2-4h-6z" fill={CREAM} />
      <circle cx="13" cy="20" r="1.2" fill={SKY} stroke="none" />
      <circle cx="54" cy="16" r="1.2" fill={SKY} stroke="none" />
    </g>
  ),
  gift: (
    <g {...s}>
      <rect x="12" y="26" width="40" height="26" rx="4" fill={SAKURA} />
      <rect x="10" y="20" width="44" height="8" rx="3" fill="#fff" />
      <path d="M32 20v32" stroke={RED} strokeWidth="3" />
      <path d="M32 20c-4-8-14-8-12-2 1 3 8 2 12 2zM32 20c4-8 14-8 12-2-1 3-8 2-12 2z" fill="#fff" />
    </g>
  ),
  curry: (
    <g {...s}>
      <path d="M8 34h48c0 10-10 18-24 18S8 44 8 34z" fill="#fff" />
      <path d="M8 34h48" />
      <path d="M12 34c2-7 10-10 18-10v10z" fill="#fff" />
      <path d="M30 24c10 0 20 3 24 10H30z" fill="#E9B872" />
      <circle cx="40" cy="30" r="2" fill={CREAM} stroke="none" />
      <circle cx="47" cy="31" r="1.6" fill={RED} stroke="none" />
      <path d="M24 20c-3-3 3-5 0-9M36 18c-3-3 3-5 0-9" stroke={ROSE} />
      <path d="M8 56h48" stroke={MIST} strokeWidth="3" />
    </g>
  ),
  crab: (
    <g {...s}>
      <ellipse cx="32" cy="38" rx="16" ry="11" fill="#F2A7A0" />
      <path d="M18 34l-8-8M46 34l8-8" />
      <path d="M10 26c-4-2-4-8 0-9 2 3 3 5 0 9zM54 26c4-2 4-8 0-9-2 3-3 5 0 9z" fill="#F2A7A0" />
      <path d="M18 44l-8 4M18 40l-9 0M46 44l8 4M46 40l9 0" />
      <path d="M27 30v-5M37 30v-5" />
      <circle cx="27" cy="24" r="2" fill="#fff" />
      <circle cx="37" cy="24" r="2" fill="#fff" />
      <path d="M28 42c2 2 6 2 8 0" stroke="#fff" />
    </g>
  ),
  fruit: (
    <g {...s}>
      <path d="M22 24c-9 0-12 8-10 16 2 7 8 12 10 12s8-5 10-12c2-8-1-16-10-16z" fill="#F28C96" />
      <path d="M16 24l6-6 6 6" fill={PINE} />
      <circle cx="18" cy="34" r="0.8" fill="#FFF3C8" stroke="none" />
      <circle cx="24" cy="38" r="0.8" fill="#FFF3C8" stroke="none" />
      <circle cx="20" cy="44" r="0.8" fill="#FFF3C8" stroke="none" />
      <circle cx="42" cy="30" r="5" fill="#CDE6A6" />
      <circle cx="48" cy="36" r="5" fill="#CDE6A6" />
      <circle cx="40" cy="40" r="5" fill="#CDE6A6" />
      <circle cx="46" cy="46" r="5" fill="#CDE6A6" />
      <path d="M44 25v-5l4-2" stroke={PINE} />
    </g>
  ),
  home: (
    <g {...s}>
      <path d="M10 30L32 12l22 18" />
      <path d="M16 26v26h32V26" fill="#fff" />
      <rect x="27" y="38" width="10" height="14" fill={CREAM} />
      <path d="M32 26c-3-3-8 0-4 5l4 3 4-3c4-5-1-8-4-5z" fill={SAKURA} stroke={ROSE} />
    </g>
  ),
}

export function Illustration({
  name,
  className = 'h-12 w-12',
  title,
}: {
  name: IllustrationKey
  className?: string
  title?: string
}) {
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {art[name]}
    </svg>
  )
}

/** 首頁主視覺：雪山、溫泉旅館、聖誕樹、雪人與小狐狸 */
export function HeroScene({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 220" className={className} role="img" aria-label="雪山下的溫泉旅館、聖誕樹與雪人插圖">
      <defs>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EAF6FF" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#hs-sky)" rx="24" />
      {/* 遠山 */}
      <path d="M-10 150 L70 70 L115 115 L170 50 L240 125 L290 80 L410 160 V220 H-10Z" fill="#D5E8F5" />
      <path d="M70 70 L52 88 L64 85 L72 92 L82 82 Z M170 50 L150 72 L163 68 L172 76 L184 64 Z M290 80 L275 94 L287 92 L296 98 Z" fill="#fff" />
      <path d="M-10 170 C60 140 120 160 200 150 S330 130 410 165 V220 H-10Z" fill="#EAF6FF" />
      {/* 月亮 */}
      <circle cx="340" cy="40" r="16" fill="#FBEBD3" />
      {/* 雪地 */}
      <path d="M-10 178 C80 166 150 172 210 170 S340 164 410 176 V220 H-10Z" fill="#fff" />
      {/* 溫泉旅館 */}
      <g stroke="#526779" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" fill="none">
        <path d="M150 128 L200 100 L250 128Z" fill="#D5E8F5" />
        <path d="M152 126 C170 124 186 116 200 102 C214 116 230 124 248 126" stroke="#fff" fill="none" />
        <rect x="160" y="128" width="80" height="44" fill="#fff" />
        <path d="M160 140h80" stroke="#FBEBD3" strokeWidth="3" />
        <rect x="192" y="150" width="16" height="22" fill="#FBEBD3" />
        <rect x="168" y="146" width="16" height="12" fill="#FFF3C8" />
        <rect x="216" y="146" width="16" height="12" fill="#FFF3C8" />
        <path d="M200 98 V90" />
        <path d="M228 96c-4-5 4-7 0-13M238 100c-4-5 4-7 0-13" stroke="#E8A0B4" />
        {/* 暖簾 */}
        <path d="M190 128h20v8h-20z" fill="#E8848F" stroke="none" />
      </g>
      {/* 聖誕樹 */}
      <g stroke="#526779" strokeWidth="2" strokeLinejoin="round">
        <path d="M100 96 l14 20 h-7 l12 16 h-8 l13 18 h-48 l13 -18 h-8 l12 -16 h-7z" fill="#B9DCCF" />
        <rect x="96" y="150" width="8" height="10" fill="#FBEBD3" />
        <path d="M100 90 l2 4 4 .5 -3 3 .8 4 -3.8 -2 -3.8 2 .8 -4 -3 -3 4 -.5z" fill="#FFE29A" />
        <circle cx="94" cy="122" r="2.5" fill="#E8848F" stroke="none" />
        <circle cx="108" cy="138" r="2.5" fill="#9CC8E6" stroke="none" />
        <circle cx="92" cy="143" r="2.5" fill="#E8A0B4" stroke="none" />
      </g>
      {/* 雪人 */}
      <g stroke="#526779" strokeWidth="2" strokeLinecap="round" fill="none">
        <circle cx="300" cy="164" r="17" fill="#fff" />
        <circle cx="300" cy="138" r="12" fill="#fff" />
        <path d="M290 129h20M294 129v-8h12v8" fill="#FCE4EC" />
        <circle cx="296" cy="137" r="1" fill="#526779" />
        <circle cx="304" cy="137" r="1" fill="#526779" />
        <path d="M300 140l5 1.5-5 1.5" stroke="#E8848F" fill="#FBEBD3" />
        <circle cx="293" cy="142" r="2" fill="#FCE4EC" stroke="none" />
        <circle cx="307" cy="142" r="2" fill="#FCE4EC" stroke="none" />
        <path d="M290 150c6 4 14 4 20 0" stroke="#9CC8E6" strokeWidth="4" />
        <path d="M284 160l-10-7M316 160l10-7" />
      </g>
      {/* 小狐狸 */}
      <g stroke="#526779" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M346 182c8-1 12-9 7-14-2 6-6 8-10 9" fill="#fff" />
        <path d="M330 168l-2-8 6 5M344 168l2-8-6 5" fill="#FBEBD3" />
        <path d="M328 172c0-4 4-6 9-6s9 2 9 6c0 6-4 10-9 10s-9-4-9-10z" fill="#fff" />
        <path d="M337 177l-1.5 1.5h3z" fill="#526779" />
        <path d="M329 182h16v6h-16z" fill="#fff" />
      </g>
      <g fill="#9CC8E6" opacity="0.7">
        <circle cx="40" cy="40" r="2" />
        <circle cx="120" cy="30" r="1.6" />
        <circle cx="230" cy="40" r="2" />
        <circle cx="270" cy="22" r="1.4" />
        <circle cx="380" cy="80" r="1.8" />
        <circle cx="20" cy="110" r="1.4" />
      </g>
    </svg>
  )
}
