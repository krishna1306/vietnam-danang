import type { ArtRegistry } from './types'

const edge = { strokeWidth: 1.3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

export const CARE_ART: ArtRegistry = {
  sunscreen: {
    c: ['#ffb84a', '#e0731a'], accent: '#fff3c4',
    draw: (u) => (
      <>
        <path d="M20 14h24l3 6v34c0 3-2 5-5 5H22c-3 0-5-2-5-5V20Z" fill={u.m} stroke={u.k} {...edge} />
        <rect x="22" y="6" width="20" height="9" rx="2.5" fill={u.w} stroke={u.k} {...edge} />
        <circle cx="32" cy="34" r="7" fill={u.a} />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d="M32 23v-3" stroke={u.a} strokeWidth="2" strokeLinecap="round" transform={`rotate(${i * 45} 32 34)`} />)}
        <path d="M22 46h20" stroke={u.w} strokeWidth="2.6" strokeLinecap="round" opacity=".85" />
        <path d="M21 22v28" stroke={u.l} strokeWidth="2" opacity=".5" strokeLinecap="round" />
      </>
    ),
  },
  cream: {
    c: ['#46b7d9', '#1c6f91'],
    draw: (u) => (
      <>
        <path d="M18 10h28l-2 6H20Z" fill={u.d} stroke={u.k} {...edge} />
        <path d="M18 10h28l4 44c0 3-2 5-5 5H19c-3 0-5-2-5-5Z" fill={u.m} stroke={u.k} {...edge} transform="translate(0 4) scale(1 .92)" />
        <rect x="24" y="30" width="16" height="12" rx="2" fill={u.w} opacity=".9" />
        <path d="M27 34h10M27 38h6" stroke={u.d} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M21 22v28" stroke={u.l} strokeWidth="2" opacity=".5" strokeLinecap="round" />
      </>
    ),
  },
  repellent: {
    c: ['#4cae4f', '#236b2a'],
    draw: (u) => (
      <>
        <rect x="20" y="22" width="24" height="36" rx="7" fill={u.m} stroke={u.k} {...edge} />
        <rect x="24" y="12" width="16" height="10" rx="3" fill={u.d} stroke={u.k} {...edge} />
        <path d="M26 8h12l4 4H22Z" fill={u.w} stroke={u.k} {...edge} />
        <ellipse cx="32" cy="40" rx="6" ry="4.4" fill={u.w} /><path d="M26 40h-3M38 40h3M32 34v-3M32 46v3" stroke={u.w} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M46 14c4-1 8 1 10 5M48 8c5 0 9 2 11 6" stroke="#9fd0ff" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity=".8" />
      </>
    ),
  },
  toothbrush: {
    c: ['#2fb5b0', '#12706c'],
    draw: (u) => (
      <>
        <rect x="26" y="26" width="12" height="34" rx="6" fill={u.m} stroke={u.k} {...edge} />
        <rect x="24" y="8" width="16" height="20" rx="6" fill={u.w} stroke={u.k} {...edge} />
        {[27, 31, 35].map((x) => <path key={x} d={`M${x} 6v7`} stroke="#6fd0ff" strokeWidth="2.4" strokeLinecap="round" />)}
        <circle cx="32" cy="38" r="2.4" fill={u.w} />
        <path d="M29 28v28" stroke={u.l} strokeWidth="1.6" opacity=".5" strokeLinecap="round" />
      </>
    ),
  },
  floss: {
    c: ['#9bd9a3', '#4c9c58'],
    draw: (u) => (
      <>
        <rect x="12" y="18" width="40" height="34" rx="10" fill={u.m} stroke={u.k} {...edge} />
        <rect x="18" y="24" width="28" height="22" rx="6" fill={u.w} opacity=".85" />
        <path d="M36 18c0-6 6-8 10-4" stroke={u.w} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M22 35h20" stroke={u.d} strokeWidth="2.4" strokeLinecap="round" />
      </>
    ),
  },
  razor: {
    c: ['#9ca3af', '#4b5563'], accent: '#37a6e6',
    draw: (u) => (
      <>
        <rect x="26" y="20" width="12" height="40" rx="5" fill={u.m} stroke={u.k} {...edge} />
        <path d="M18 8h28l2 12H16Z" fill={u.d} stroke={u.k} {...edge} />
        <path d="M20 13h24" stroke={u.a} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M29 26v28" stroke={u.l} strokeWidth="1.6" opacity=".55" strokeLinecap="round" />
      </>
    ),
  },
  trimmer: {
    c: ['#e8eaf0', '#8d96a8'], accent: '#37a6e6',
    draw: (u) => (
      <>
        <rect x="23" y="22" width="18" height="38" rx="7" fill={u.m} stroke={u.k} {...edge} />
        <path d="M24 22V10h16v12Z" fill={u.d} stroke={u.k} {...edge} />
        {[27, 30, 33, 36].map((x) => <path key={x} d={`M${x} 6v4`} stroke="#555" strokeWidth="1.4" />)}
        <circle cx="32" cy="38" r="3" fill={u.a} />
      </>
    ),
  },
  comb: {
    c: ['#b07fe3', '#6a3aa6'],
    draw: (u) => (
      <>
        <rect x="6" y="14" width="52" height="14" rx="5" fill={u.m} stroke={u.k} {...edge} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${10 + i * 4} 28v22`} stroke={u.m} strokeWidth="2.6" strokeLinecap="round" />)}
        <path d="M10 19h44" stroke={u.l} strokeWidth="1.6" opacity=".6" strokeLinecap="round" />
      </>
    ),
  },
  clipper: {
    c: ['#c0c6d2', '#667085'],
    draw: (u) => (
      <>
        <path d="M10 40 50 20c4-2 7 3 3 6L22 48Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M10 46 46 42c4 0 6 5 2 7L12 54c-4 1-6-6-2-8Z" fill={u.d} stroke={u.k} {...edge} />
        <circle cx="52" cy="14" r="5" fill="none" stroke={u.m} strokeWidth="3" />
      </>
    ),
  },
  perfume: {
    c: ['#e86aa6', '#98336a'], accent: '#e8c36a',
    draw: (u) => (
      <>
        <rect x="12" y="24" width="40" height="34" rx="8" fill={u.m} fillOpacity=".85" stroke={u.k} {...edge} />
        <rect x="26" y="14" width="12" height="10" rx="2" fill={u.a} stroke={u.k} {...edge} />
        <rect x="22" y="6" width="20" height="9" rx="3" fill={u.d} stroke={u.k} {...edge} />
        <ellipse cx="32" cy="42" rx="12" ry="9" fill={u.w} opacity=".25" />
        <path d="M18 32c-2 8-1 16 2 22" stroke={u.w} strokeWidth="2.4" opacity=".6" strokeLinecap="round" fill="none" />
      </>
    ),
  },
  bottle: {
    c: ['#f0a04b', '#b3641a'],
    draw: (u) => (
      <>
        <rect x="19" y="18" width="26" height="40" rx="8" fill={u.m} stroke={u.k} {...edge} />
        <rect x="25" y="8" width="14" height="11" rx="3" fill={u.w} stroke={u.k} {...edge} />
        <rect x="22" y="28" width="20" height="16" rx="3" fill={u.w} opacity=".9" />
        <path d="M26 33h12M26 38h8" stroke={u.d} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M23 22v32" stroke={u.l} strokeWidth="2" opacity=".5" strokeLinecap="round" />
      </>
    ),
  },
  goggles: {
    c: ['#2a8fd6', '#154d85'],
    draw: (u) => (
      <>
        <path d="M2 30h8M54 30h8" stroke={u.d} strokeWidth="5" strokeLinecap="round" />
        <rect x="8" y="20" width="22" height="20" rx="9" fill="#bfe6ff" fillOpacity=".7" stroke={u.m} strokeWidth="4" />
        <rect x="34" y="20" width="22" height="20" rx="9" fill="#bfe6ff" fillOpacity=".7" stroke={u.m} strokeWidth="4" />
        <path d="M30 29h4" stroke={u.d} strokeWidth="3.4" strokeLinecap="round" />
        <path d="M13 26l7 7M39 26l7 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".8" />
      </>
    ),
  },
  swimcap: {
    c: ['#ff6fa5', '#c2336e'],
    draw: (u) => (
      <>
        <path d="M10 42c0-18 9-30 22-30s22 12 22 30Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M8 42h48v6c0 3-2 4-5 4H13c-3 0-5-1-5-4Z" fill={u.d} stroke={u.k} {...edge} />
        <path d="M20 22c3-5 8-7 13-7" stroke={u.l} strokeWidth="2.4" strokeLinecap="round" opacity=".65" fill="none" />
      </>
    ),
  },
  ball: {
    c: ['#ff8a3d', '#c4410a'],
    draw: (u) => (
      <>
        <circle cx="32" cy="32" r="24" fill={u.m} stroke={u.k} {...edge} />
        <path d="M32 8c-10 10-10 38 0 48M32 8c10 10 10 38 0 48M8 32h48" stroke={u.w} strokeWidth="2.6" fill="none" opacity=".9" />
        <path d="M16 20c4-5 9-8 14-9" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".5" fill="none" />
      </>
    ),
  },
  bucket: {
    c: ['#37b4e6', '#1a6f98'], accent: '#ffd23f',
    draw: (u) => (
      <>
        <path d="M16 24 20 56h24l4-32Z" fill={u.m} stroke={u.k} {...edge} />
        <ellipse cx="32" cy="24" rx="16" ry="5" fill={u.d} stroke={u.k} {...edge} />
        <path d="M18 24c0-12 28-12 28 0" fill="none" stroke={u.a} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M24 32l2 18" stroke={u.l} strokeWidth="2.2" strokeLinecap="round" opacity=".55" />
        <path d="M50 38l8-12-4-3-8 12Z" fill={u.a} stroke={u.k} {...edge} />
      </>
    ),
  },
  pump: {
    c: ['#ee5a5a', '#a31f2b'],
    draw: (u) => (
      <>
        <rect x="14" y="28" width="30" height="22" rx="7" fill={u.m} stroke={u.k} {...edge} />
        <rect x="42" y="34" width="14" height="8" rx="3" fill={u.d} stroke={u.k} {...edge} />
        <path d="M22 28v-8h14v8" fill="none" stroke={u.d} strokeWidth="3.6" strokeLinecap="round" />
        <circle cx="29" cy="39" r="4.6" fill={u.w} opacity=".9" /><path d="M29 36v3l2 2" stroke={u.d} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  frisbee: {
    c: ['#7cd1ff', '#2273b8'],
    draw: (u) => (
      <>
        <ellipse cx="32" cy="38" rx="26" ry="11" fill={u.d} stroke={u.k} {...edge} />
        <ellipse cx="32" cy="33" rx="26" ry="11" fill={u.m} stroke={u.k} {...edge} />
        <ellipse cx="32" cy="33" rx="15" ry="5.6" fill="none" stroke={u.w} strokeWidth="2" opacity=".75" />
        <path d="M12 30c4-4 10-6 18-6" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".55" fill="none" />
      </>
    ),
  },
  box: {
    c: ['#c9a77a', '#8a6a3f'],
    draw: (u) => (
      <>
        <path d="M32 8 8 20v26l24 12 24-12V20Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M8 20l24 12 24-12M32 32v26" fill="none" stroke={u.k} strokeWidth="1.3" />
        <path d="M20 14l24 12v8l-6 3v-8L14 17Z" fill={u.l} opacity=".35" />
      </>
    ),
  },
}
