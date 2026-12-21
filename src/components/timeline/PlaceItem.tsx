import { useState } from 'react'
import { motion } from 'motion/react'
import { AlertTriangle, Banknote, BookOpen, CheckCircle2, ChevronDown, Compass, ExternalLink, ListOrdered, Map as MapIcon } from 'lucide-react'
import type { DayId, Place } from '@/types/trip'
import { buildGoogleMapsUrl, cn } from '@/lib/utils'
import { CATEGORY_META } from '@/lib/icons'
import { checkHours } from '@/lib/hours'
import { formatVnd } from '@/lib/cash'
import { useParkGuide } from '@/context/ParkGuideContext'
import { InsideSteps } from './InsideSteps'
import { PlaceWeatherOverlay, PlaceWeatherPanel } from '@/components/weather/PlaceWeather'

const ORDINALS = ['First', 'Second', 'Third', 'Fourth', 'Fifth']

interface PlaceItemProps {
  place: Place
  dayId: DayId
  stopNumber: number
  start: string
  until: string
  note: string
  accent: string
  selected: boolean
  onSelect: () => void
  onOpenGuide: () => void
}

export function PlaceItem({ place, dayId, stopNumber, start, until, note, accent, selected, onSelect, onOpenGuide }: PlaceItemProps) {
  const meta = CATEGORY_META[place.category]
  const check = checkHours(place.hours, start, until)
  const [stepsOpen, setStepsOpen] = useState(true)
  const parkGuide = useParkGuide()
  const required = place.fees.filter((f) => !f.optional && f.vnd > 0)

  return (
    <motion.article
      onClick={onSelect}
      className={cn('overflow-hidden rounded-3xl border bg-card shadow-sm transition-all', selected ? 'border-primary ring-2 ring-primary/30 shadow-xl' : 'border-border hover:shadow-lg')}
    >
      <div className="group cursor-pointer sm:flex">
        <div className="relative h-44 shrink-0 overflow-hidden sm:h-auto sm:w-48">
          <img src={place.image} alt={place.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <PlaceWeatherOverlay placeId={place.id} dayId={dayId} start={start} until={until} />
          <span className="absolute left-3 top-3 rounded-full bg-[#FFD90F] px-3 py-1 font-mono text-[11px] font-bold text-black shadow-md">
            {ORDINALS[stopNumber - 1] ?? `Stop ${stopNumber}`} stop
          </span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider" style={{ color: meta.color }}>
            <meta.icon className="h-3.5 w-3.5" />
            {meta.label} · {place.vietnameseName}
          </div>
          <h3 className="mt-1 font-display text-xl font-semibold leading-snug text-foreground">{place.name}</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{note}</p>

          <div className="mt-3 space-y-1.5 text-[11px]">
            <div className={cn('flex items-start gap-1.5 rounded-xl px-2.5 py-1.5', check.status === 'ok' && 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300', check.status === 'tight' && 'bg-amber-500/15 text-amber-700 dark:text-amber-300', check.status === 'closed' && 'bg-red-500/15 text-red-700 dark:text-red-300')}>
              {check.status === 'ok' ? <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" /> : <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
              <span><strong>{check.message}</strong> {place.hours.text}</span>
            </div>
            {place.hours.note && <p className="px-1 text-muted-foreground">{place.hours.note}</p>}
            <PlaceWeatherPanel placeId={place.id} dayId={dayId} start={start} until={until} />
            <div className="flex flex-wrap items-center gap-1.5">
              <Banknote className="h-3.5 w-3.5 text-accent" />
              {required.length === 0 && <span className="rounded-full bg-secondary px-2 py-0.5 text-foreground/85">Free</span>}
              {required.map((f) => (
                <span key={f.label} className="rounded-full bg-secondary px-2 py-0.5 text-foreground/85">
                  {f.label.split(' (')[0]}: <strong>{formatVnd(f.vnd)}</strong>{f.unit === 'boat of 2' && ' per boat'}
                </span>
              ))}
            </div>
          </div>

          {place.deepDive && (
            <button type="button" onClick={(e) => { e.stopPropagation(); parkGuide.open(place) }} className="mt-4 flex w-full items-center gap-3 rounded-2xl bg-gradient-to-r from-[#E4572E] to-[#D96B27] px-4 py-3 text-left text-white shadow-lg transition hover:brightness-110 cursor-pointer">
              <Compass className="h-6 w-6 shrink-0" />
              <span className="min-w-0">
                <span className="block text-sm font-bold">Deep dive: park map and best route</span>
                <span className="block text-[11px] opacity-90">Cable car lines, where to go first, and a family-friendly path</span>
              </span>
            </button>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={onOpenGuide} className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm transition hover:opacity-90 cursor-pointer">
              <BookOpen className="h-3.5 w-3.5" />
              History and icons
            </button>
            <button type="button" onClick={onSelect} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-2.5 text-xs font-semibold text-foreground transition hover:bg-secondary cursor-pointer">
              <MapIcon className="h-3.5 w-3.5" />
              Show on map
            </button>
            <a href={buildGoogleMapsUrl(place.name, place.coords)} target="_blank" rel="noopener noreferrer" aria-label={`Open ${place.name} in Google Maps`} className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:bg-secondary hover:text-foreground">
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {place.inside.length > 0 && (
        <div className="border-t border-border bg-secondary/25 p-4 sm:p-5" onClick={(e) => e.stopPropagation()}>
          <button type="button" onClick={() => setStepsOpen((o) => !o)} className="flex w-full items-center justify-between text-left cursor-pointer">
            <span className="inline-flex items-center gap-2 font-display text-base font-semibold text-foreground">
              <ListOrdered className="h-4 w-4" style={{ color: accent }} />
              Inside {place.name.split(' &')[0]}: {place.inside.length} steps in order
            </span>
            <ChevronDown className={cn('h-4 w-4 text-muted-foreground transition-transform', stepsOpen && 'rotate-180')} />
          </button>
          {stepsOpen && (
            <div className="mt-4">
              <InsideSteps steps={place.inside} accent={accent} />
              <p className="mt-1 text-[11px] text-muted-foreground">Fees and hours checked: {place.checked}</p>
            </div>
          )}
        </div>
      )}
    </motion.article>
  )
}
