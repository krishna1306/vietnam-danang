import { useId } from 'react'

export const SCOOT_PLANE_WIDTH = 224

/** Side-view Scoot jet centred on (0,0), nose pointing right. Embed inside an <svg>. */
export function ScootPlaneShape() {
  const uid = useId().replace(/:/g, '')
  const shade = `scoot-shade-${uid}`
  const fuselage =
    'M 112 3 C 110 -7 100 -12 86 -13 L -60 -13 C -80 -13 -96 -15 -108 -19 L -108 -12 C -98 -2 -82 9 -62 11 L 72 11 C 94 11 108 9 112 3 Z'

  return (
    <g>
      <defs>
        <linearGradient id={shade} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#6b4a00" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      <path d="M -78 -2 L -106 4 L -94 6 L -68 0 Z" fill="#CFA000" />
      <path d="M 10 3 L -40 27 L -26 27 L 34 5 Z" fill="#E7B800" />
      <path d="M 10 3 L -40 27 L -34 27 L 4 6 Z" fill="#B88F00" opacity="0.55" />

      <path d="M 2 8 L 8 16 L 26 16 L 30 8 Z" fill="#9AA5AE" />
      <rect x="-8" y="13" width="44" height="14" rx="7" fill="#E9EEF2" />
      <rect x="-8" y="13" width="44" height="14" rx="7" fill="none" stroke="#B7C1C9" strokeWidth="0.8" />
      <rect x="29" y="14.5" width="9" height="11" rx="4.5" fill="#1B1B1B" />
      <ellipse cx="33.5" cy="20" rx="2.2" ry="4.2" fill="#555" />

      <path d="M -74 -13 L -104 -52 L -88 -52 L -48 -13 Z" fill="#FFD90F" />
      <path d="M -74 -13 L -104 -52 L -99 -52 L -66 -13 Z" fill="#fff" opacity="0.22" />
      <path d="M -86 -34 L -96 -46 L -90 -46 L -80 -34 Z" fill="#111" />
      <circle cx="-95" cy="-52" r="1.7" fill="#ff3b30" className="scoot-beacon" />

      <path d={fuselage} fill="#FFD90F" />
      <path d={fuselage} fill={`url(#${shade})`} />
      <path d="M -60 8 L 72 8" stroke="#B88F00" strokeWidth="0.8" opacity="0.6" />

      <path d="M 98 -9 L 106 -4 L 99 -3.5 Z" fill="#17242B" />
      <path d="M 88 -10 L 96 -9 L 96 -4 L 89 -4 Z" fill="#17242B" />

      {Array.from({ length: 16 }).map((_, i) => (
        <rect key={i} x={-66 + i * 8.4} y="-3" width="3.6" height="5" rx="1.8" fill="#17242B" />
      ))}

      <text
        x="-62"
        y="-5.2"
        fontSize="10.5"
        fontWeight="800"
        fontStyle="italic"
        letterSpacing="0.6"
        fill="#111"
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        scoot
      </text>

      <path d="M 20 -13 L 22 -16 L 30 -16 L 32 -13 Z" fill="#E7B800" />
    </g>
  )
}

export function ScootPlane({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="-116 -58 232 90"
      className={className}
      role="img"
      aria-label="Scoot airplane"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <ScootPlaneShape />
    </svg>
  )
}
