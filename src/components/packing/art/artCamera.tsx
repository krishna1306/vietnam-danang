import type { ArtRegistry } from './types'

const edge = { strokeWidth: 1.3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

export const CAMERA_ART: ArtRegistry = {
  camera: {
    c: ['#3a3f4a', '#12141a'], accent: '#e4572e',
    draw: (u) => (
      <>
        <path d="M6 22c0-3 2-5 5-5h8l3-5h20l3 5h8c3 0 5 2 5 5v26c0 3-2 5-5 5H11c-3 0-5-2-5-5Z" fill={u.m} stroke={u.k} {...edge} />
        <circle cx="32" cy="35" r="14" fill="#1b1f27" stroke="#8a93a6" strokeWidth="2.4" />
        <circle cx="32" cy="35" r="9" fill="#0b0e14" stroke="#4b556a" strokeWidth="1.4" />
        <circle cx="29" cy="32" r="3" fill="#7fb7ff" opacity=".7" />
        <circle cx="50" cy="24" r="2.2" fill={u.a} /><rect x="10" y="21" width="9" height="4" rx="1" fill={u.w} opacity=".5" />
      </>
    ),
  },
  lens: {
    c: ['#4a505c', '#14171c'], accent: '#e4572e',
    draw: (u) => (
      <>
        <rect x="14" y="14" width="36" height="42" rx="6" fill={u.m} stroke={u.k} {...edge} />
        <rect x="14" y="18" width="36" height="6" fill={u.d} /><rect x="14" y="40" width="36" height="8" fill={u.d} />
        {[18, 23, 28, 33, 38, 43, 48].map((x) => <path key={x} d={`M${x} 42v4`} stroke={u.w} strokeWidth="1" opacity=".5" />)}
        <ellipse cx="32" cy="14" rx="18" ry="6" fill="#0b0e14" stroke="#8a93a6" strokeWidth="2.2" />
        <ellipse cx="32" cy="14" rx="10" ry="3.4" fill="#27508a" /><ellipse cx="28" cy="13" rx="3.5" ry="1.4" fill="#9fd0ff" opacity=".7" />
        <rect x="14" y="30" width="36" height="2.6" fill={u.a} />
      </>
    ),
  },
  tripod: {
    c: ['#59606e', '#262a33'],
    draw: (u) => (
      <>
        <path d="M32 18 16 58M32 18l16 40M32 18v40" stroke={u.m} strokeWidth="4.2" strokeLinecap="round" />
        <path d="M32 18 16 58M32 18l16 40" stroke={u.l} strokeWidth="1.2" strokeLinecap="round" opacity=".5" />
        <rect x="22" y="9" width="20" height="9" rx="3" fill={u.d} stroke={u.k} {...edge} />
        <rect x="26" y="3" width="12" height="6" rx="2" fill={u.m} stroke={u.k} {...edge} />
        <circle cx="16" cy="58" r="2.2" fill="#222" /><circle cx="48" cy="58" r="2.2" fill="#222" /><circle cx="32" cy="58" r="2.2" fill="#222" />
      </>
    ),
  },
  camerabag: {
    c: ['#4d6a5b', '#233b2f'],
    draw: (u) => (
      <>
        <path d="M14 20c0-9 8-14 18-14s18 5 18 14" fill="none" stroke={u.d} strokeWidth="3.2" strokeLinecap="round" />
        <rect x="8" y="18" width="48" height="36" rx="8" fill={u.m} stroke={u.k} {...edge} />
        <path d="M8 30h48" stroke={u.d} strokeWidth="2" />
        <circle cx="32" cy="42" r="8" fill="#12161b" stroke="#8a93a6" strokeWidth="2" /><circle cx="32" cy="42" r="3.6" fill="#27508a" />
        <rect x="22" y="22" width="20" height="5" rx="2" fill={u.l} opacity=".5" />
      </>
    ),
  },
  actioncam: {
    c: ['#1ba0e2', '#0a4d85'], accent: '#ffd23f',
    draw: (u) => (
      <>
        <rect x="12" y="14" width="40" height="32" rx="8" fill={u.m} stroke={u.k} {...edge} />
        <circle cx="29" cy="30" r="11" fill="#10161e" stroke="#9fb0c9" strokeWidth="2.2" /><circle cx="29" cy="30" r="6" fill="#1d3f6f" /><circle cx="26.5" cy="27.5" r="2" fill="#9fd0ff" opacity=".8" />
        <rect x="44" y="20" width="4" height="8" rx="2" fill={u.a} /><circle cx="46" cy="38" r="1.8" fill={u.w} opacity=".8" />
        <path d="M32 46v10M26 56h12" stroke={u.d} strokeWidth="3.4" strokeLinecap="round" />
      </>
    ),
  },
  gimbal: {
    c: ['#2e3340', '#0f1218'], accent: '#37d67a',
    draw: (u) => (
      <>
        <rect x="22" y="34" width="20" height="26" rx="8" fill={u.m} stroke={u.k} {...edge} />
        <circle cx="32" cy="44" r="3.2" fill={u.a} /><rect x="29" y="50" width="6" height="5" rx="2" fill={u.d} />
        <path d="M20 30c0-9 5-16 12-16" stroke={u.d} strokeWidth="3.6" fill="none" strokeLinecap="round" />
        <rect x="26" y="6" width="22" height="20" rx="6" fill={u.m} stroke={u.k} {...edge} />
        <circle cx="38" cy="16" r="5" fill="#10161e" stroke="#9fb0c9" strokeWidth="1.6" /><circle cx="36.5" cy="14.5" r="1.6" fill="#9fd0ff" />
      </>
    ),
  },
  selfiestick: {
    c: ['#6b7280', '#2f3440'],
    draw: (u) => (
      <>
        <path d="M18 58 44 20" stroke={u.m} strokeWidth="5.5" strokeLinecap="round" />
        <path d="M18 58 44 20" stroke={u.l} strokeWidth="1.4" strokeLinecap="round" opacity=".6" />
        <rect x="14" y="48" width="10" height="14" rx="4" fill="#222" stroke={u.k} {...edge} transform="rotate(34 19 55)" />
        <rect x="38" y="4" width="18" height="30" rx="4" fill={u.d} stroke={u.k} {...edge} transform="rotate(34 47 19)" />
        <rect x="41" y="8" width="12" height="20" rx="2" fill="#0b1118" transform="rotate(34 47 19)" />
      </>
    ),
  },
  flash: {
    c: ['#e4572e', '#8e2a12'], accent: '#ffd23f',
    draw: (u) => (
      <>
        <rect x="26" y="40" width="12" height="18" rx="3" fill={u.d} stroke={u.k} {...edge} />
        <rect x="14" y="8" width="36" height="32" rx="6" fill={u.m} stroke={u.k} {...edge} />
        <rect x="19" y="13" width="26" height="14" rx="3" fill="#fff6d1" stroke={u.k} strokeWidth="1" />
        <path d="m34 15-6 8h5l-3 6 8-9h-5Z" fill={u.a} />
        <path d="M20 34h24" stroke={u.w} strokeWidth="2" strokeLinecap="round" opacity=".6" />
      </>
    ),
  },
}
