import { useEffect, useRef, useState } from 'react'
import { animate, splitText, stagger } from 'animejs'
import { CalendarDays, MapPinned, Moon, Sparkles, Sun } from 'lucide-react'
import { CLASSIC_PLACES } from '@/data/places'

const TRIP_START = new Date('2026-12-22T15:00:00+08:00').getTime()
const TRIP_END = new Date('2026-12-26T21:50:00+08:00').getTime()

function getCountdown() {
  const now = Date.now()
  if (now < TRIP_START) return { value: Math.ceil((TRIP_START - now) / 86_400_000), label: 'days until takeoff' }
  if (now < TRIP_END) return { value: 1, label: 'trip in progress' }
  return { value: 0, label: 'trip complete' }
}

function CountChip({ value, label, icon }: { value: number; label: string; icon: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const counter = { n: 0 }
    const anim = animate(counter, {
      n: value,
      duration: 1400,
      delay: 900,
      ease: 'outExpo',
      onUpdate: () => {
        el.textContent = String(Math.round(counter.n))
      },
    })
    return () => {
      anim.revert()
    }
  }, [value])

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs text-white/85 backdrop-blur">
      {icon}
      <span ref={ref} className="font-mono text-base font-bold text-[#FFD90F]">0</span>
      <span>{label}</span>
    </div>
  )
}

export function HeroHeader({ dark, onToggleTheme }: { dark: boolean; onToggleTheme: () => void }) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const [mounted, setMounted] = useState(false)
  const countdown = getCountdown()

  useEffect(() => {
    setMounted(true)
    const el = titleRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const split = splitText(el, { chars: { wrap: 'clip' } })
    const anim = animate(split.chars, {
      y: ['110%', '0%'],
      opacity: [0, 1],
      duration: 900,
      delay: stagger(32, { start: 150 }),
      ease: 'outExpo',
    })
    return () => {
      anim.revert()
      split.revert()
    }
  }, [])

  return (
    <div className="relative px-1 pb-5 pt-1 text-white">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD90F]/40 bg-[#FFD90F]/10 px-3.5 py-1 text-xs font-semibold text-[#FFD90F]">
          <Sparkles className="h-3.5 w-3.5" />
          Dec 22 to Dec 26 · Central Vietnam
        </span>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={dark ? 'Switch to sunlit theme' : 'Switch to lantern night theme'}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium backdrop-blur transition hover:bg-white/20 cursor-pointer"
        >
          {dark ? <Sun className="h-3.5 w-3.5 text-[#FFD90F]" /> : <Moon className="h-3.5 w-3.5" />}
          {dark ? 'Sunlit' : 'Lantern Night'}
        </button>
      </div>

      <h1
        ref={titleRef}
        className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
        style={{ visibility: mounted ? 'visible' : 'hidden' }}
      >
        Da Nang Coastal Atlas
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
        Singapore to the Han River in under three hours. Pick a day below to see where you are going, in order.
      </p>

      <div className="mt-4 flex flex-wrap gap-2.5">
        <CountChip value={countdown.value} label={countdown.label} icon={<CalendarDays className="h-4 w-4 text-white/70" />} />
        <CountChip value={5} label="days" icon={<Sun className="h-4 w-4 text-white/70" />} />
        <CountChip value={CLASSIC_PLACES.length} label="places on the map" icon={<MapPinned className="h-4 w-4 text-white/70" />} />
      </div>
    </div>
  )
}
