import { useEffect, useRef } from 'react'
import { animate } from 'animejs'

const R = 44
const C = 2 * Math.PI * R

export function ProgressRing({ done, total }: { done: number; total: number }) {
  const arc = useRef<SVGCircleElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  const last = useRef({ f: 0, n: 0 })
  const fraction = total ? done / total : 0

  useEffect(() => {
    const el = arc.current
    const text = label.current
    if (!el || !text) return
    const state = { f: last.current.f, n: last.current.n }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const paint = () => {
      el.style.strokeDashoffset = String(C * (1 - state.f))
      text.textContent = String(Math.round(state.n))
    }
    if (reduced) {
      state.f = fraction
      state.n = done
      paint()
    } else {
      const anim = animate(state, { f: fraction, n: done, duration: 900, ease: 'outExpo', onUpdate: paint })
      last.current = { f: fraction, n: done }
      return () => {
        anim.revert()
      }
    }
    last.current = { f: fraction, n: done }
  }, [done, fraction])

  return (
    <div className="relative h-28 w-28 shrink-0" role="img" aria-label={`${done} of ${total} packed`}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r={R} fill="none" stroke="currentColor" strokeOpacity=".14" strokeWidth="9" />
        <circle ref={arc} cx="50" cy="50" r={R} fill="none" stroke={fraction >= 1 ? '#37d67a' : '#FFD90F'} strokeWidth="9" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl font-semibold leading-none"><span ref={label}>0</span></span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-wider opacity-70">of {total}</span>
      </div>
    </div>
  )
}
