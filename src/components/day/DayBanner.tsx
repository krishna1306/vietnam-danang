import { useEffect, useRef } from 'react'
import { animate, splitText, stagger } from 'animejs'
import { MapPin, Utensils } from 'lucide-react'
import type { DayMeta } from '@/types/trip'
import { getPlace } from '@/lib/trip'

export function DayBanner({ day, sights, meals }: { day: DayMeta; sights: number; meals: number }) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const cover = getPlace(day.coverPlaceId)

  useEffect(() => {
    const el = titleRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const split = splitText(el, { words: { wrap: 'clip' } })
    const anim = animate(split.words, { y: ['110%', '0%'], duration: 800, delay: stagger(70), ease: 'outExpo' })
    return () => {
      anim.revert()
      split.revert()
    }
  }, [day.id])

  return (
    <section className="relative overflow-hidden rounded-[2rem] text-white shadow-2xl">
      <img src={cover.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0" style={{ background: `linear-gradient(115deg, ${day.gradient[0]}f2 0%, ${day.gradient[0]}b3 45%, rgba(4,18,26,0.7) 100%)` }} />
      <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-end sm:p-10">
        <div className="shrink-0">
          <div className="font-display text-8xl font-semibold leading-none drop-shadow-lg sm:text-9xl">{day.dayNumber}</div>
          <div className="mt-2 font-mono text-sm font-semibold tracking-[0.25em]">{day.month} · {day.weekday.toUpperCase()}</div>
        </div>
        <div className="min-w-0">
          <span className="rounded-full bg-white/20 px-3 py-1 font-mono text-[11px] font-bold backdrop-blur">{day.shortLabel}</span>
          <h2 ref={titleRef} className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-5xl">{day.title}</h2>
          <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-base">{day.tagline}</p>
          <div className="mt-4 flex flex-wrap gap-2.5 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/35 px-3 py-1.5 backdrop-blur"><MapPin className="h-3.5 w-3.5 text-[#FFD90F]" />{sights} {sights === 1 ? 'stop' : 'stops'}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/35 px-3 py-1.5 backdrop-blur"><Utensils className="h-3.5 w-3.5 text-[#FFD90F]" />{meals} {meals === 1 ? 'meal' : 'meals'}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
