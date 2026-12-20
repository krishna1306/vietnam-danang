import { motion } from 'motion/react'
import { ArrowRight, MapPin, PlaneLanding, PlaneTakeoff, Utensils } from 'lucide-react'
import type { DayMeta } from '@/types/trip'
import { DayRainBadge } from '@/components/weather/DayRainBadge'
import { getDayMealCount, getDaySightCount, getDayStops, getFlight, getPlace } from '@/lib/trip'

interface DayCardProps {
  day: DayMeta
  onOpen: () => void
}

export const cardVariants = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as const, stiffness: 150, damping: 20 } },
}

export function DayCard({ day, onOpen }: DayCardProps) {
  const cover = getPlace(day.coverPlaceId)
  const stops = getDayStops(day)
  const flightItem = day.schedule.find((i) => i.kind === 'flight')
  const flight = flightItem && flightItem.kind === 'flight' ? getFlight(flightItem.flightId) : null

  return (
    <motion.button
      type="button"
      variants={cardVariants}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.985 }}
      onClick={onOpen}
      className="group relative flex h-[26rem] flex-col overflow-hidden rounded-[1.75rem] bg-card text-left shadow-lg ring-1 ring-border transition-shadow hover:shadow-2xl cursor-pointer"
    >
      <div className="relative h-[55%] overflow-hidden">
        <img src={cover.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(160deg, ${day.gradient[0]}cc 0%, transparent 55%, rgba(0,0,0,0.55) 100%)` }} />
        <div className="absolute left-5 top-4 text-white">
          <div className="font-display text-6xl font-semibold leading-none drop-shadow-md">{day.dayNumber}</div>
          <div className="mt-1 font-mono text-xs font-semibold tracking-[0.2em]">{day.month} · {day.weekday.toUpperCase()}</div>
        </div>
        <span
          className="absolute right-4 top-4 rounded-full px-3 py-1 font-mono text-[11px] font-bold text-white shadow-md"
          style={{ background: `linear-gradient(90deg, ${day.gradient[0]}, ${day.gradient[1]})` }}
        >
          {day.shortLabel}
        </span>
        {flight && (
          <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#FFD90F] px-3 py-1 font-mono text-[11px] font-bold text-black shadow-md">
            {flightItem?.kind === 'flight' && flightItem.mode === 'arrive' ? <PlaneLanding className="h-3.5 w-3.5" /> : <PlaneTakeoff className="h-3.5 w-3.5" />}
            {flight.flightNumber} · {flightItem?.time}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold leading-snug text-foreground">{day.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{day.tagline}</p>
        <div className="mt-2"><DayRainBadge day={day} /></div>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex -space-x-2">
              {stops.slice(0, 4).map((s) => (
                <img key={s.place.id} src={s.place.image} alt="" className="h-8 w-8 rounded-full object-cover ring-2 ring-card" />
              ))}
            </div>
            <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-primary" />{getDaySightCount(day)}</span>
            <span className="inline-flex items-center gap-1"><Utensils className="h-3.5 w-3.5 text-accent" />{getDayMealCount(day)}</span>
          </div>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-1">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </motion.button>
  )
}
