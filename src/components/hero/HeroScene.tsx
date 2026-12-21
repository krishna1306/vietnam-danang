import { useEffect, useRef, useState } from 'react'
import { animate, createDrawable, createMotionPath, createScope, createTimeline, stagger } from 'animejs'
import { ScootPlaneShape } from './ScootPlane'
import { LanternField } from './LanternField'

const OUT_PATH = 'M 200 290 Q 600 -40 1000 290'
const BACK_PATH = 'M 1000 290 Q 600 -40 200 290'
// Phones get their own composition: the full route (both cities) in a taller frame, a higher arc, bigger plane and labels.
const OUT_PATH_COMPACT = 'M 200 290 Q 600 -330 1000 290'
const BACK_PATH_COMPACT = 'M 1000 290 Q 600 -330 200 290'
const COMPACT_QUERY = '(max-width: 639px)'

function useCompact() {
  const [compact, setCompact] = useState(() => window.matchMedia(COMPACT_QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(COMPACT_QUERY)
    const onChange = () => setCompact(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return compact
}

function wavePath(y: number, amp: number, period: number) {
  let d = `M -${period} ${y}`
  for (let x = -period; x < 1400; x += period) {
    d += ` q ${period / 4} ${-amp} ${period / 2} 0 t ${period / 2} 0`
  }
  return `${d} L 1400 420 L -${period} 420 Z`
}

const STARS = Array.from({ length: 22 }, (_, i) => ({
  x: (i * 137) % 1180 + 10,
  y: (i * 53) % 130 + 8,
  yHigh: (i * 53) % 230 - 90,
  r: 0.8 + ((i * 7) % 5) * 0.35,
}))

export function HeroScene({ leg, onChange }: { leg: 'outbound' | 'return'; onChange: (leg: 'outbound' | 'return') => void }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const compact = useCompact()

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const path = root.querySelector<SVGPathElement>('.leg-path')
    if (!path) return

    const scope = createScope({ root }).add(() => {
      if (reduced) {
        const mid = path.getPointAtLength(path.getTotalLength() / 2)
        const plane = root.querySelector<SVGGElement>('.plane-g')
        if (plane) plane.style.transform = `translate(${mid.x}px, ${mid.y}px)`
        return
      }
      animate('.star', { opacity: [0.15, 1], duration: 1700, delay: stagger(180), alternate: true, loop: true })
      animate('.cloud-a', { translateX: [-260, 1300], duration: 80000, ease: 'linear', loop: true })
      animate('.cloud-b', { translateX: [-260, 1300], duration: 120000, ease: 'linear', loop: true })
      animate('.wave-1', { translateX: [0, -140], duration: 7000, ease: 'linear', loop: true })
      animate('.wave-2', { translateX: [-140, 0], duration: 9000, ease: 'linear', loop: true })
      animate('.city-ring', { scale: [1, 2.6], opacity: [0.7, 0], duration: 1800, loop: true, ease: 'outQuad' })
      animate('.sun-glow', { scale: [1, 1.08], opacity: [0.8, 1], duration: 3600, alternate: true, loop: true, ease: 'inOutSine' })

      createTimeline({ loop: true, loopDelay: 1100, defaults: { ease: 'inOutSine' } })
        .add('.plane-g', { ...createMotionPath(path), duration: 7200 }, 0)
        .add(createDrawable('.trail'), { draw: ['0 0', '0 1'], duration: 7200 }, 0)
    })
    return () => scope.revert()
  }, [leg, compact])

  const isReturn = leg === 'return'
  const outPath = compact ? OUT_PATH_COMPACT : OUT_PATH
  const backPath = compact ? BACK_PATH_COMPACT : BACK_PATH
  const planeScale = compact ? 0.8 : 0.5
  const labelSize = compact ? 40 : 22

  return (
    <div className="relative">
      <div className="mb-3 flex flex-wrap justify-center gap-2 sm:absolute sm:left-4 sm:top-4 sm:z-10 sm:mb-0 sm:justify-start">
        {([['outbound', 'TR518 · Dec 22'], ['return', 'TR519 · Dec 26']] as const).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-pressed={leg === id}
            className={`rounded-full px-4 py-2.5 font-mono text-[11px] sm:py-1.5 font-bold backdrop-blur transition cursor-pointer ${leg === id ? 'bg-[#FFD90F] text-black shadow-lg' : 'bg-black/40 text-white/85 hover:bg-black/55'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div ref={rootRef} className="relative overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/10">
      <svg
        viewBox={compact ? '90 -100 1020 500' : '0 50 1200 330'}
        preserveAspectRatio={compact ? 'xMidYMid meet' : 'xMidYMid slice'}
        className={compact ? 'block h-auto w-full' : 'block w-full aspect-[1200/330]'}
        role="img"
        aria-label="Animated Scoot flight between Singapore and Da Nang"
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#071c2b" />
            <stop offset="0.45" stopColor="#14566a" />
            <stop offset="0.78" stopColor="#e58a4f" />
            <stop offset="1" stopColor="#f6c277" />
          </linearGradient>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d7a8c" />
            <stop offset="1" stopColor="#06303c" />
          </linearGradient>
          <linearGradient id="trailGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFD90F" stopOpacity="0.15" />
            <stop offset="1" stopColor="#FFD90F" stopOpacity="0.95" />
          </linearGradient>
          <radialGradient id="sunGrad">
            <stop offset="0" stopColor="#fff2c2" />
            <stop offset="0.35" stopColor="#ffc46b" stopOpacity="0.9" />
            <stop offset="1" stopColor="#ff9a4d" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect y="-200" width="1200" height="610" fill="url(#sky)" />
        {STARS.map((s, i) => (
          <circle key={i} className="star" cx={s.x} cy={compact ? s.yHigh : s.y} r={s.r} fill="#fff" opacity="0.4" />
        ))}
        <g className="sun-glow" style={{ transformOrigin: '620px 300px' }}>
          <circle cx="620" cy="300" r="170" fill="url(#sunGrad)" />
        </g>

        <g className="cloud-a" opacity="0.5" fill="#fff">
          <ellipse cx="0" cy="90" rx="70" ry="14" />
          <ellipse cx="34" cy="78" rx="38" ry="14" />
          <ellipse cx="-30" cy="82" rx="34" ry="11" />
        </g>
        <g className="cloud-b" opacity="0.32" fill="#fff">
          <ellipse cx="0" cy="160" rx="90" ry="12" />
          <ellipse cx="40" cy="150" rx="44" ry="13" />
        </g>

        <g fill="#082230" opacity="0.92">
          <rect x="30" y="238" width="22" height="62" />
          <rect x="58" y="214" width="18" height="86" />
          <rect x="84" y="250" width="20" height="50" />
          <path d="M 112 300 L 118 176 L 140 176 L 142 300 Z" />
          <path d="M 148 300 L 152 168 L 176 168 L 178 300 Z" />
          <path d="M 184 300 L 190 178 L 212 178 L 214 300 Z" />
          <path d="M 100 176 Q 165 156 232 176 L 226 184 Q 165 170 106 184 Z" />
          <rect x="226" y="246" width="26" height="54" />
          <rect x="258" y="266" width="20" height="34" />
        </g>
        <g fill="#082230" opacity="0.92">
          <path d="M 850 300 C 910 250 960 196 1034 176 C 1100 164 1150 216 1200 300 Z" />
          <path d="M 1040 178 q 3 -24 6 -24 q 3 0 4 8 q 2 10 -1 16 z" fill="#f3efe3" opacity="0.9" />
        </g>

        <path d={wavePath(300, 6, 140)} className="wave-2" fill="url(#sea)" opacity="0.75" />
        <path d={wavePath(312, 7, 140)} className="wave-1" fill="#0b4a5a" opacity="0.85" />
        <rect y="332" width="1200" height="70" fill="#06303c" opacity="0.9" />

        <path className="leg-path" d={isReturn ? backPath : outPath} fill="none" stroke="#fff" strokeOpacity="0.12" strokeDasharray="3 9" strokeWidth="2" />
        <path className="trail" d={isReturn ? backPath : outPath} fill="none" stroke="url(#trailGrad)" strokeWidth="3.2" strokeLinecap="round" />

        {[{ x: 200, code: 'SIN', color: '#FFD90F' }, { x: 1000, code: 'DAD', color: '#ff8a4c' }].map((c) => (
          <g key={c.code}>
            <circle className="city-ring" cx={c.x} cy="296" r="6" fill="none" stroke={c.color} strokeWidth="2" style={{ transformOrigin: `${c.x}px 296px` }} />
            <circle cx={c.x} cy="296" r="6" fill={c.color} stroke="#fff" strokeWidth="2" />
            <text x={c.x} y={compact ? 358 : 350} textAnchor="middle" fill="#fff" fontSize={labelSize} fontWeight="700" style={{ fontFamily: 'var(--font-mono)' }}>{c.code}</text>
          </g>
        ))}

        <g className="plane-g">
          <g transform={isReturn ? `scale(${planeScale} -${planeScale})` : `scale(${planeScale})`}>
            <ScootPlaneShape />
          </g>
        </g>
      </svg>
      <LanternField count={14} />
      </div>
    </div>
  )
}
