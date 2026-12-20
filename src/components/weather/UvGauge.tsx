import { useEffect, useRef } from 'react'
import { animate, createDrawable } from 'animejs'
import { uvLevel } from '@/lib/weather'

const ARC = 'M 10 52 A 40 40 0 0 1 90 52'
const MAX_UV = 12

export function UvGauge({ uv, size = 76 }: { uv: number; size?: number }) {
  const ref = useRef<SVGPathElement>(null)
  const level = uvLevel(uv)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const [drawable] = createDrawable(el)
    const end = Math.min(uv / MAX_UV, 1)
    if (reduced || end === 0) {
      drawable.draw = `0 ${end}`
      return
    }
    const anim = animate(drawable, { draw: ['0 0', `0 ${end}`], duration: 1100, ease: 'outExpo' })
    return () => {
      anim.revert()
    }
  }, [uv])

  return (
    <div className="flex flex-col items-center" style={{ width: size }} title={`UV index ${uv.toFixed(1)}: ${level.label}. ${level.advice}`}>
      <svg viewBox="0 0 100 60" className="w-full" role="img" aria-label={`UV index ${uv.toFixed(1)}, ${level.label}`}>
        <path d={ARC} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="9" strokeLinecap="round" />
        <path ref={ref} d={ARC} fill="none" stroke={level.color} strokeWidth="9" strokeLinecap="round" />
        <text x="50" y="50" textAnchor="middle" fontSize="22" fontWeight="700" fill="currentColor" style={{ fontFamily: 'var(--font-mono)' }}>
          {uv.toFixed(1)}
        </text>
      </svg>
      <span className="-mt-1 text-[10px] font-semibold" style={{ color: level.color }}>UV {level.label}</span>
    </div>
  )
}
