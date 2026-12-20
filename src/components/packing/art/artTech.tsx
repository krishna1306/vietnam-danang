import type { ArtRegistry } from './types'

const edge = { strokeWidth: 1.3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

export const TECH_ART: ArtRegistry = {
  phone: {
    c: ['#5b6475', '#1b2130'], accent: '#37a6e6',
    draw: (u) => (
      <>
        <rect x="17" y="5" width="30" height="54" rx="7" fill={u.m} stroke={u.k} {...edge} />
        <rect x="20" y="9" width="24" height="46" rx="4" fill="#0b1118" />
        <rect x="20" y="9" width="24" height="46" rx="4" fill={u.a} opacity=".28" />
        <rect x="27" y="11" width="10" height="3" rx="1.5" fill="#000" />
        <circle cx="26" cy="24" r="4" fill={u.a} opacity=".9" /><circle cx="38" cy="24" r="4" fill="#f6c945" opacity=".9" /><circle cx="26" cy="35" r="4" fill="#e4572e" opacity=".9" /><circle cx="38" cy="35" r="4" fill="#37d67a" opacity=".9" />
        <path d="M22 12c4 1 8 3 10 8" stroke="#fff" strokeWidth="1.4" opacity=".35" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  earbuds: {
    c: ['#e8eaf0', '#9aa1b3'],
    draw: (u) => (
      <>
        <path d="M22 8c-6 0-10 5-10 11 0 5 3 9 6 11l-1 18c0 3 5 3 5 0l1-18c4-1 7-5 7-10 0-7-3-12-8-12Z" fill={u.m} stroke={u.k} {...edge} />
        <path d="M42 8c6 0 10 5 10 11 0 5-3 9-6 11l1 18c0 3-5 3-5 0l-1-18c-4-1-7-5-7-10 0-7 3-12 8-12Z" fill={u.m} stroke={u.k} {...edge} />
        <circle cx="21" cy="18" r="3" fill={u.d} /><circle cx="43" cy="18" r="3" fill={u.d} />
      </>
    ),
  },
  headset: {
    c: ['#2f3542', '#0c0e13'], accent: '#d4a84b',
    draw: (u) => (
      <>
        <path d="M10 36V30c0-13 9-22 22-22s22 9 22 22v6" fill="none" stroke={u.m} strokeWidth="5" strokeLinecap="round" />
        <path d="M14 30c0-10 8-17 18-17" stroke={u.l} strokeWidth="1.6" opacity=".5" fill="none" strokeLinecap="round" />
        <rect x="5" y="32" width="15" height="24" rx="7" fill={u.m} stroke={u.k} {...edge} />
        <rect x="44" y="32" width="15" height="24" rx="7" fill={u.m} stroke={u.k} {...edge} />
        <circle cx="12.5" cy="44" r="3.4" fill={u.a} /><circle cx="51.5" cy="44" r="3.4" fill={u.a} />
      </>
    ),
  },
  speaker: {
    c: ['#e4572e', '#8e2a12'],
    draw: (u) => (
      <>
        <rect x="6" y="16" width="52" height="32" rx="16" fill={u.m} stroke={u.k} {...edge} />
        <circle cx="21" cy="32" r="9" fill={u.d} stroke={u.k} strokeWidth="1.2" /><circle cx="21" cy="32" r="4" fill="#111" />
        <circle cx="43" cy="32" r="9" fill={u.d} stroke={u.k} strokeWidth="1.2" /><circle cx="43" cy="32" r="4" fill="#111" />
        <circle cx="32" cy="22" r="2" fill={u.w} /><circle cx="32" cy="42" r="2" fill={u.w} />
        <path d="M12 24c4-3 9-4 15-3" stroke={u.l} strokeWidth="2" opacity=".55" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  powerbank: {
    c: ['#3e4a63', '#1a2134'], accent: '#37d67a',
    draw: (u) => (
      <>
        <rect x="14" y="6" width="36" height="52" rx="7" fill={u.m} stroke={u.k} {...edge} />
        <rect x="20" y="12" width="24" height="8" rx="2" fill="#0b1118" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={22 + i * 6} y="14" width="4" height="4" rx="1" fill={i < 3 ? u.a : '#334'} />)}
        <path d="M34 26 26 40h6l-2 10 8-14h-6Z" fill="#f6c945" stroke={u.k} strokeWidth="1" strokeLinejoin="round" />
        <path d="M18 12c-2 8-2 28 0 40" stroke={u.l} strokeWidth="2" opacity=".4" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  cablepouch: {
    c: ['#f2c14e', '#c8891b'], accent: '#e4572e',
    draw: (u) => (
      <>
        <rect x="8" y="16" width="48" height="36" rx="9" fill={u.m} stroke={u.k} {...edge} />
        <path d="M8 26h48" stroke={u.d} strokeWidth="2.2" />
        <path d="M12 26c8 4 16 4 24 0" stroke={u.k} strokeWidth="1" fill="none" opacity=".4" />
        <path d="M44 6c8 2 10 10 6 16" stroke={u.a} strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M18 34c6 6 14 6 20 0s8-2 10 2" stroke={u.w} strokeWidth="2.6" strokeLinecap="round" fill="none" opacity=".8" />
        <rect x="42" y="38" width="8" height="6" rx="1.5" fill={u.d} />
      </>
    ),
  },
  charger: {
    c: ['#f1f3f6', '#98a0b0'],
    draw: (u) => (
      <>
        <rect x="14" y="8" width="26" height="30" rx="5" fill={u.m} stroke={u.k} {...edge} />
        <rect x="19" y="3" width="3.5" height="6" fill="#b8bcc6" /><rect x="31" y="3" width="3.5" height="6" fill="#b8bcc6" />
        <rect x="20" y="16" width="14" height="14" rx="3" fill="none" stroke={u.d} strokeWidth="1.6" />
        <path d="M27 38v10c0 6 12 4 14 10" stroke={u.d} strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="40" y="52" width="14" height="7" rx="2.5" fill={u.d} stroke={u.k} {...edge} />
      </>
    ),
  },
  kindle: {
    c: ['#2e3138', '#111317'],
    draw: (u) => (
      <>
        <rect x="12" y="5" width="40" height="54" rx="5" fill={u.m} stroke={u.k} {...edge} />
        <rect x="16" y="9" width="32" height="42" rx="2" fill="#efe9da" />
        <path d="M20 16h24M20 21h24M20 26h18M20 33h24M20 38h24M20 43h12" stroke="#6b6558" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="32" cy="55" r="1.6" fill={u.w} opacity=".6" />
      </>
    ),
  },
  fan: {
    c: ['#46c3a3', '#1d7a66'],
    draw: (u) => (
      <>
        <rect x="27" y="40" width="10" height="20" rx="4" fill={u.d} stroke={u.k} {...edge} />
        <circle cx="32" cy="26" r="20" fill={u.l} fillOpacity=".25" stroke={u.m} strokeWidth="3.2" />
        {[0, 72, 144, 216, 288].map((a) => <path key={a} d="M32 26c-2-8 2-13 6-14 3 5 1 11-6 14Z" fill={u.m} stroke={u.k} strokeWidth="1" transform={`rotate(${a} 32 26)`} />)}
        <circle cx="32" cy="26" r="3.6" fill={u.w} stroke={u.k} strokeWidth="1" />
      </>
    ),
  },
  tablet: {
    c: ['#8d94a3', '#454c5c'],
    draw: (u) => (
      <>
        <rect x="8" y="9" width="48" height="46" rx="6" fill={u.m} stroke={u.k} {...edge} />
        <rect x="12" y="13" width="40" height="38" rx="3" fill="#0b1118" />
        <path d="M16 40c8-12 14-4 20-12s10 0 12-4" stroke="#37a6e6" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <circle cx="48" cy="52" r="0" />
      </>
    ),
  },
  stand: {
    c: ['#8a8f9c', '#3f4452'],
    draw: (u) => (
      <>
        <path d="M10 56h44l-4-6H14Z" fill={u.d} stroke={u.k} {...edge} />
        <path d="M18 50 32 14l16 36" fill="none" stroke={u.m} strokeWidth="5" strokeLinecap="round" />
        <rect x="22" y="8" width="20" height="14" rx="3" fill={u.m} stroke={u.k} {...edge} />
      </>
    ),
  },
  flighttx: {
    c: ['#5a8dee', '#2a4aa6'],
    draw: (u) => (
      <>
        <rect x="16" y="22" width="32" height="20" rx="8" fill={u.m} stroke={u.k} {...edge} />
        <circle cx="26" cy="32" r="4" fill={u.w} opacity=".85" /><rect x="34" y="29" width="8" height="6" rx="3" fill={u.d} />
        <path d="M32 22V8M24 12l8-6 8 6" stroke={u.d} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M18 46c4 5 24 5 28 0" stroke={u.d} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".6" />
      </>
    ),
  },
}
