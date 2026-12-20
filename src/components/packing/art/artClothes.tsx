import type { ArtRegistry } from './types'

const edge = { strokeWidth: 1.3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

export const CLOTHES_ART: ArtRegistry = {
  tshirt: {
    c: ['#4aa3df', '#1f5f99'],
    draw: (u) => (
      <>
        <path d="M21 11 8 19l5 10 6-3v26h26V26l6 3 5-10-13-8c-2 5-6 7-11 7s-9-2-11-7Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M21 11c2 5 6 7 11 7s9-2 11-7" fill="none" stroke={u.d} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M19 28v22M13 29 9 21" stroke={u.l} strokeWidth="2" strokeLinecap="round" opacity=".5" />
      </>
    ),
  },
  vest: {
    c: ['#f4efe6', '#c9bfae'],
    draw: (u) => (
      <>
        <path d="M21 9v10c0 5 5 8 11 8s11-3 11-8V9l6 3v40H15V12Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M21 9v10c0 5 5 8 11 8s11-3 11-8V9" fill="none" stroke={u.d} strokeWidth="1.6" />
        <path d="M20 30v20" stroke={u.w} strokeWidth="2" strokeLinecap="round" opacity=".6" />
      </>
    ),
  },
  polo: {
    c: ['#3fb58f', '#1b7a5f'],
    draw: (u) => (
      <>
        <path d="M21 11 8 19l5 10 6-3v26h26V26l6 3 5-10-13-8-5 5h-11Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="m21 11 7 8 4-3 4 3 7-8-6-2-5 5-5-5Z" fill={u.w} stroke={u.k} {...edge} />
        <path d="M32 16v14" stroke={u.d} strokeWidth="1.6" />
        <circle cx="32" cy="22" r="1.1" fill={u.d} /><circle cx="32" cy="27" r="1.1" fill={u.d} />
      </>
    ),
  },
  shirt: {
    c: ['#e8e2d6', '#a99f8c'],
    draw: (u) => (
      <>
        <path d="M22 9 7 25l5 24 8-2V22l2-3v35h20V19l2 3v25l8 2 5-24L42 9l-5 5h-10Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="m22 9 6 8 4-3 4 3 6-8-5 5h-10Z" fill={u.w} stroke={u.k} {...edge} />
        <path d="M32 14v38" stroke={u.d} strokeWidth="1.4" />
        {[22, 30, 38, 46].map((y) => <circle key={y} cx="32" cy={y} r="1" fill={u.d} />)}
      </>
    ),
  },
  briefs: {
    c: ['#5b6bd6', '#31388f'],
    draw: (u) => (
      <>
        <path d="M9 20h46c0 9-8 14-13 24-3 6-17 6-20 0C17 34 9 29 9 20Z" fill={u.m} stroke={u.k} {...edge} />
        <rect x="9" y="16" width="46" height="7" rx="3" fill={u.d} stroke={u.k} {...edge} />
        <path d="M14 22c4 5 8 8 11 14M50 22c-4 5-8 8-11 14" stroke={u.l} strokeWidth="1.6" strokeLinecap="round" opacity=".55" fill="none" />
      </>
    ),
  },
  shorts: {
    c: ['#e0a458', '#a8641c'],
    draw: (u) => (
      <>
        <path d="M13 12h38l4 38H36l-4-18-4 18H9Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M13 12h38v6H13Z" fill={u.d} />
        <path d="M32 18v14" stroke={u.k} strokeWidth="1.2" /><path d="M18 24h8" stroke={u.l} strokeWidth="1.6" opacity=".6" strokeLinecap="round" />
      </>
    ),
  },
  swimshorts: {
    c: ['#27b3c9', '#0f6e8a'],
    draw: (u) => (
      <>
        <path d="M13 12h38l4 36H36l-4-16-4 16H9Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M13 12h38v6H13Z" fill={u.d} />
        <path d="M10 30 53 32M10 38l45 2" stroke={u.w} strokeWidth="2" opacity=".7" />
        <path d="M30 18v6" stroke={u.w} strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  },
  jeans: {
    c: ['#4a78b8', '#233f73'],
    draw: (u) => (
      <>
        <path d="M17 7h30l4 50H35l-3-30-3 30H13Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M17 7h30v6H17Z" fill={u.d} />
        <path d="M21 17c3 0 5 2 5 5M43 17c-3 0-5 2-5 5M32 13v14" fill="none" stroke="#f2c76e" strokeWidth="1.1" strokeDasharray="2 1.6" />
      </>
    ),
  },
  jacket: {
    c: ['#8a9a6d', '#4d5a38'],
    draw: (u) => (
      <>
        <path d="M22 8 8 18l-1 33h9l2-22v25h28V29l2 22h9l-1-33L42 8c-2 4-5 6-10 6s-8-2-10-6Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M22 8c2 4 5 6 10 6s8-2 10-6l-3 12H25Z" fill={u.d} opacity=".7" />
        <path d="M32 14v39" stroke={u.k} strokeWidth="1.5" /><rect x="29.5" y="22" width="5" height="4" rx="1" fill={u.l} />
        <path d="M18 34h8M38 34h8" stroke={u.l} strokeWidth="1.8" strokeLinecap="round" opacity=".5" />
      </>
    ),
  },
  raincoat: {
    c: ['#ffd23f', '#e09a00'],
    draw: (u) => (
      <>
        <path d="M32 6c-8 0-13 6-12 14l-12 8 4 26 14-6h12l14 6 4-26-12-8c1-8-4-14-12-14Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M32 11c-5 0-8 4-8 9 0 3 3 5 8 5s8-2 8-5c0-5-3-9-8-9Z" fill={u.d} opacity=".6" />
        <path d="M32 26v27M22 48c3 1 6 1 10 1s7 0 10-1" stroke={u.k} strokeWidth="1.2" fill="none" />
        <path d="M20 22l-9 7" stroke={u.l} strokeWidth="2" strokeLinecap="round" opacity=".6" />
      </>
    ),
  },
  belt: {
    c: ['#7a4a2b', '#3e2412'],
    draw: (u) => (
      <>
        <rect x="6" y="26" width="52" height="11" rx="4" fill={u.m} stroke={u.k} {...edge} />
        <path d="M10 31.5h42" stroke={u.l} strokeWidth="1.2" strokeDasharray="3 2" opacity=".6" />
        <rect x="23" y="22" width="16" height="19" rx="3" fill="none" stroke="#d9d4c7" strokeWidth="3.2" />
        <rect x="31" y="27" width="3" height="9" rx="1" fill="#d9d4c7" />
      </>
    ),
  },
  socks: {
    c: ['#f08a5d', '#b83b5e'],
    draw: (u) => (
      <>
        <path d="M22 7h17v25l12 10c3 3 3 9-1 12-4 3-12 1-18-4L18 38c-3-3-4-6-3-9Z" fill={u.m} stroke={u.k} {...edge} />
        <rect x="22" y="7" width="17" height="8" fill={u.w} stroke={u.k} {...edge} />
        <path d="M22 20h17M20 27h19" stroke={u.w} strokeWidth="2" opacity=".6" />
        <path d="M32 49c4 3 9 4 13 3" stroke={u.d} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  cap: {
    c: ['#e74c3c', '#992d22'],
    draw: (u) => (
      <>
        <path d="M12 38c0-14 9-22 21-22s20 8 20 22Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M10 38c10-2 22-2 34 0 5 2 9 5 9 8-8-4-22-5-43-4Z" fill={u.d} stroke={u.k} {...edge} />
        <circle cx="33" cy="16" r="2.4" fill={u.d} />
        <path d="M33 17v21M21 21c-3 4-4 9-4 14" stroke={u.k} strokeWidth="1" fill="none" opacity=".5" />
        <path d="M18 28c2-5 6-8 11-9" stroke={u.l} strokeWidth="2" strokeLinecap="round" opacity=".55" fill="none" />
      </>
    ),
  },
  towel: {
    c: ['#f2c14e', '#c8891b'],
    draw: (u) => (
      <>
        <path d="M10 20 30 14l24 6v26l-24 5-20-5Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="m10 20 20 6 24-6M30 26v25" fill="none" stroke={u.k} strokeWidth="1.2" />
        <path d="M14 33l16 4 22-5M14 40l16 4 22-5" stroke={u.w} strokeWidth="2" opacity=".6" fill="none" />
      </>
    ),
  },
}
