import type { ArtRegistry } from './types'

const edge = { strokeWidth: 1.3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

export const GEAR_ART: ArtRegistry = {
  sneakers: {
    c: ['#f2f2f0', '#8e98a6'], accent: '#e4572e',
    draw: (u) => (
      <>
        <path d="M6 40c0-6 4-8 9-9l9-2 4-8 6 3c3 6 9 8 17 9 6 1 9 3 9 8v4H6Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M6 44h52v5c0 2-1 3-3 3H9c-2 0-3-1-3-3Z" fill={u.w} stroke={u.k} {...edge} />
        <path d="M24 29l6 6M30 26l6 6M36 29l5 4" stroke={u.a} strokeWidth="2" strokeLinecap="round" />
        <path d="M10 36c3-3 7-4 12-4" stroke={u.l} strokeWidth="2" strokeLinecap="round" opacity=".6" fill="none" />
      </>
    ),
  },
  slipon: {
    c: ['#7ea1bd', '#3d607e'],
    draw: (u) => (
      <>
        <path d="M6 40c0-5 3-8 9-9l12-2c4 2 9 3 16 5 8 2 15 4 15 10v3H6Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M6 44h52v5c0 2-1 3-3 3H9c-2 0-3-1-3-3Z" fill={u.w} stroke={u.k} {...edge} />
        <path d="M24 29c4 2 8 6 18 8" stroke={u.d} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M12 36c3-2 6-3 10-4" stroke={u.l} strokeWidth="2" strokeLinecap="round" opacity=".6" fill="none" />
      </>
    ),
  },
  sandals: {
    c: ['#3aa17e', '#1d6650'],
    draw: (u) => (
      <>
        <path d="M10 48c0-8 4-30 15-32 6-1 9 4 8 10 7 2 17 6 20 14 1 4-1 8-6 8H16c-4 0-6-2-6-6Z" fill={u.w} stroke={u.k} {...edge} opacity=".55" />
        <path d="M18 24c6-2 12 0 15 4l11 4" fill="none" stroke={u.m} strokeWidth="6" strokeLinecap="round" />
        <path d="M21 40c8-4 17-4 26 0" fill="none" stroke={u.m} strokeWidth="6" strokeLinecap="round" />
        <path d="M20 22c5-1 9 0 12 3" stroke={u.l} strokeWidth="1.8" strokeLinecap="round" fill="none" opacity=".6" />
      </>
    ),
  },
  flipflops: {
    c: ['#ff7a59', '#c43e1c'],
    draw: (u) => (
      <>
        <path d="M14 56c-6-2-7-14-4-30 2-10 8-17 14-16 6 1 7 12 6 24-1 15-9 24-16 22Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M18 12c6-1 9 4 9 10M18 12c-2 4-1 8 3 11" stroke={u.w} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M44 56c-6 3-14-4-14-20 0-14 6-26 12-26 6 1 9 12 7 26-1 11-2 18-5 20Z" fill={u.m} stroke={u.k} {...edge} opacity=".92" />
        <path d="M40 14c4 0 8 4 8 10M42 15c-3 3-4 7-2 10" stroke={u.w} strokeWidth="3" strokeLinecap="round" fill="none" />
      </>
    ),
  },
  umbrella: {
    c: ['#4f7cff', '#2a3fa8'],
    draw: (u) => (
      <>
        <path d="M32 8C16 8 7 20 6 33c4-4 8-4 12 0 3-4 7-4 10 0 2-4 6-4 8 0 3-4 7-4 10 0 4-4 8-4 12 0-1-13-10-25-26-25Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M32 8c-5 6-7 15-6 25M32 8c5 6 7 15 6 25" stroke={u.d} strokeWidth="1.2" fill="none" />
        <path d="M32 33v20c0 4 6 4 6 0" stroke="#5a4a42" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M14 18c3-4 7-6 12-7" stroke={u.l} strokeWidth="2" strokeLinecap="round" opacity=".6" fill="none" />
      </>
    ),
  },
  glasses: {
    c: ['#b7a27a', '#6b5a3b'],
    draw: (u) => (
      <>
        <rect x="6" y="22" width="22" height="18" rx="7" fill={u.l} fillOpacity=".25" stroke={u.m} strokeWidth="3.2" />
        <rect x="36" y="22" width="22" height="18" rx="7" fill={u.l} fillOpacity=".25" stroke={u.m} strokeWidth="3.2" />
        <path d="M28 28c3-2 5-2 8 0M6 26 3 22M58 26l3-4" fill="none" stroke={u.m} strokeWidth="3" strokeLinecap="round" />
        <path d="M11 27l8 8M41 27l8 8" stroke={u.w} strokeWidth="1.6" opacity=".7" strokeLinecap="round" />
      </>
    ),
  },
  sunglasses: {
    c: ['#2c2c34', '#0e0e14'], accent: '#f7b733',
    draw: (u) => (
      <>
        <path d="M5 24h54l-2 4c-1 8-6 13-13 12-6-1-8-5-9-9h-6c-1 4-3 8-9 9-7 1-12-4-13-12Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M12 28c2 5 6 7 10 6M44 28c2 5 6 7 10 6" stroke={u.a} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".85" />
        <path d="M10 27l7 3M42 27l7 3" stroke={u.w} strokeWidth="1.6" strokeLinecap="round" opacity=".55" />
      </>
    ),
  },
  watch: {
    c: ['#3d4a5c', '#171d27'], accent: '#37d67a',
    draw: (u) => (
      <>
        <path d="M23 4h18l2 14H21ZM21 46h22l-2 14H23Z" fill={u.d} stroke={u.k} {...edge} />
        <rect x="14" y="16" width="36" height="32" rx="11" fill={u.m} stroke={u.k} {...edge} />
        <rect x="18" y="20" width="28" height="24" rx="8" fill="#0b1118" />
        <circle cx="32" cy="32" r="8" fill="none" stroke={u.a} strokeWidth="2.6" strokeDasharray="30 20" strokeLinecap="round" />
        <path d="M32 27v5l4 2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M21 23c3-2 7-3 11-3" stroke="#fff" strokeWidth="1.4" opacity=".35" strokeLinecap="round" fill="none" />
      </>
    ),
  },
  wallet: {
    c: ['#3f8f5c', '#1d5232'],
    draw: (u) => (
      <>
        <path d="M8 18c0-3 2-5 5-5h34l-2 6" fill={u.d} stroke={u.k} {...edge} />
        <rect x="6" y="18" width="52" height="34" rx="6" fill={u.m} stroke={u.k} {...edge} />
        <path d="M42 28h16v12H42a6 6 0 0 1 0-12Z" fill={u.d} stroke={u.k} {...edge} />
        <circle cx="46" cy="34" r="2.2" fill="#f2c76e" />
        <path d="M12 24h24" stroke={u.l} strokeWidth="2" strokeLinecap="round" opacity=".55" />
      </>
    ),
  },
  cards: {
    c: ['#8b5cf6', '#4527a0'], accent: '#f6c945',
    draw: (u) => (
      <>
        <rect x="6" y="14" width="42" height="27" rx="4" fill={u.d} stroke={u.k} {...edge} transform="rotate(-10 27 27)" />
        <rect x="14" y="22" width="44" height="28" rx="4" fill={u.m} stroke={u.k} {...edge} />
        <rect x="14" y="28" width="44" height="6" fill="#161228" opacity=".8" />
        <rect x="19" y="38" width="10" height="7" rx="1.5" fill={u.a} />
        <path d="M35 42h18" stroke={u.w} strokeWidth="2" strokeLinecap="round" opacity=".7" />
      </>
    ),
  },
  cash: {
    c: ['#79c06b', '#357a3d'],
    draw: (u) => (
      <>
        <rect x="6" y="16" width="46" height="26" rx="3" fill={u.d} stroke={u.k} {...edge} transform="rotate(-8 29 29)" />
        <rect x="12" y="22" width="46" height="26" rx="3" fill={u.m} stroke={u.k} {...edge} />
        <circle cx="35" cy="35" r="7.5" fill="none" stroke={u.w} strokeWidth="2" opacity=".8" />
        <text x="35" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill={u.w} fontFamily="serif">$</text>
        <path d="M16 26h6M48 44h6" stroke={u.w} strokeWidth="2" strokeLinecap="round" opacity=".7" />
      </>
    ),
  },
  passport: {
    c: ['#c0392b', '#7d1f16'], accent: '#e8c36a',
    draw: (u) => (
      <>
        <rect x="13" y="6" width="38" height="52" rx="4" fill={u.m} stroke={u.k} {...edge} />
        <rect x="13" y="6" width="6" height="52" rx="3" fill={u.d} />
        <circle cx="33" cy="26" r="9" fill="none" stroke={u.a} strokeWidth="2" />
        <path d="M24 26h18M33 17c-4 5-4 13 0 18M33 17c4 5 4 13 0 18" stroke={u.a} strokeWidth="1.3" fill="none" />
        <path d="M23 44h20M26 49h14" stroke={u.a} strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  idcard: {
    c: ['#3b82c4', '#1c4a7e'],
    draw: (u) => (
      <>
        <rect x="6" y="14" width="52" height="36" rx="5" fill={u.m} stroke={u.k} {...edge} />
        <circle cx="21" cy="29" r="6" fill={u.w} opacity=".9" /><path d="M11 45c1-7 6-9 10-9s9 2 10 9Z" fill={u.w} opacity=".9" />
        <path d="M37 24h15M37 31h15M37 38h10" stroke={u.w} strokeWidth="2.4" strokeLinecap="round" opacity=".8" />
      </>
    ),
  },
  keys: {
    c: ['#c9ccd3', '#7a8190'],
    draw: (u) => (
      <>
        <circle cx="18" cy="24" r="12" fill="none" stroke={u.m} strokeWidth="5" />
        <path d="M27 31 54 54M44 45l5-5M50 51l5-5" stroke={u.m} strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M27 31 54 54" stroke={u.l} strokeWidth="1.5" strokeLinecap="round" opacity=".7" />
        <rect x="40" y="6" width="16" height="22" rx="3" fill="#e4572e" stroke={u.k} {...edge} />
        <path d="M44 14h8M44 19h5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  pen: {
    c: ['#3d5a80', '#1b2a41'], accent: '#e8c36a',
    draw: (u) => (
      <>
        <path d="M46 7 57 18 24 51 9 55l4-15Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="m46 7 11 11-5 5-11-11Z" fill={u.a} stroke={u.k} {...edge} />
        <path d="m13 40 11 11-15 4Z" fill="#e9d8b4" stroke={u.k} {...edge} />
        <path d="M9 55l2-8 6 6Z" fill="#222" />
        <path d="M22 32 38 16" stroke={u.l} strokeWidth="2" strokeLinecap="round" opacity=".55" />
      </>
    ),
  },
  pouch: {
    c: ['#33c2a2', '#0e7a68'],
    draw: (u) => (
      <>
        <path d="M12 20h40l5 32c0 3-2 5-5 5H12c-3 0-5-2-5-5Z" fill={u.m} fillOpacity=".78" stroke={u.k} {...edge} />
        <path d="M12 20h40v6H12Z" fill={u.d} stroke={u.k} {...edge} />
        <path d="M18 12h28l-2 8H20Z" fill={u.w} stroke={u.k} {...edge} />
        <circle cx="32" cy="40" r="6.5" fill="none" stroke={u.w} strokeWidth="2.2" opacity=".85" />
        <path d="M18 32c-1 6-1 12 1 18" stroke={u.l} strokeWidth="2.2" strokeLinecap="round" opacity=".55" fill="none" />
      </>
    ),
  },
  trashbag: {
    c: ['#3b3f47', '#14161a'],
    draw: (u) => (
      <>
        <path d="M24 7c-3 4-3 6 2 9-9 3-17 11-17 24 0 11 8 17 23 17s23-6 23-17c0-13-8-21-17-24 5-3 5-5 2-9-3 3-6 4-8 4s-5-1-8-4Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M24 16c4 3 12 3 16 0" stroke={u.l} strokeWidth="2.4" strokeLinecap="round" opacity=".6" fill="none" />
        <path d="M16 36c-1 6 0 12 4 16" stroke={u.l} strokeWidth="2.4" strokeLinecap="round" opacity=".45" fill="none" />
      </>
    ),
  },
  bag: {
    c: ['#9c6b4a', '#5c3a22'],
    draw: (u) => (
      <>
        <path d="M18 18c0-8 5-12 14-12s14 4 14 12" fill="none" stroke={u.d} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M10 22c0-3 2-5 5-5h34c3 0 5 2 5 5l3 28c0 3-2 6-5 6H12c-3 0-5-3-5-6Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M10 28h44" stroke={u.d} strokeWidth="2" />
        <rect x="26" y="26" width="12" height="8" rx="2" fill="#e8c36a" stroke={u.k} strokeWidth="1" />
        <path d="M14 40c1 5 1 9 3 12" stroke={u.l} strokeWidth="2" strokeLinecap="round" opacity=".5" fill="none" />
      </>
    ),
  },
  document: {
    c: ['#f4f4f6', '#b8bcc8'], accent: '#37a6e6',
    draw: (u) => (
      <>
        <path d="M14 6h26l12 12v40H14Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M40 6v12h12" fill={u.d} stroke={u.k} {...edge} />
        <path d="M21 26h22M21 33h22M21 40h14" stroke={u.a} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="45" cy="47" r="7" fill="#37d67a" stroke={u.k} strokeWidth="1.2" /><path d="m41.5 47 2.5 2.6 4.5-5" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  pillow: {
    c: ['#8fb8de', '#4f7fae'],
    draw: (u) => (
      <>
        <path d="M32 8c-14 0-24 7-24 20 0 9 3 14 8 16 4 2 6 8 16 8s12-6 16-8c5-2 8-7 8-16C56 15 46 8 32 8Zm0 18c-6 0-9 3-9 6s3 6 9 6 9-3 9-6-3-6-9-6Z" fill={u.m} fillRule="evenodd" stroke={u.k} {...edge} />
        <path d="M14 22c2-5 7-8 13-9" stroke={u.l} strokeWidth="2.2" strokeLinecap="round" opacity=".6" fill="none" />
      </>
    ),
  },
  tool: {
    c: ['#9aa3b2', '#4a5260'], accent: '#e4572e',
    draw: (u) => (
      <>
        <rect x="8" y="24" width="48" height="16" rx="7" fill={u.m} stroke={u.k} {...edge} />
        <path d="M14 24 8 8h8l8 16Z" fill={u.l} stroke={u.k} {...edge} />
        <path d="M50 40l6 16h-8l-6-16Z" fill={u.l} stroke={u.k} {...edge} />
        <circle cx="32" cy="32" r="3.2" fill={u.a} /><path d="M20 30h8M36 34h8" stroke={u.w} strokeWidth="1.8" strokeLinecap="round" opacity=".6" />
      </>
    ),
  },
}
