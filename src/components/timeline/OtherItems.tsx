import { motion } from 'motion/react'
import { Clock, ExternalLink, Map as MapIcon, MapPin, PlaneLanding, PlaneTakeoff, Utensils } from 'lucide-react'
import type { DiningSlot, FlightLeg } from '@/types/trip'
import { SCOOT_YELLOW } from '@/lib/icons'
import { buildGoogleMapsUrl, cn } from '@/lib/utils'
import { getRestaurant } from '@/lib/trip'
import { ScootPlane } from '@/components/hero/ScootPlane'

const STATUS_LABEL: Record<DiningSlot['status'], string> = {
  chosen: 'Chosen',
  planned: 'Planned, likely',
  options: 'Choose one of these',
  open: 'Open, suggestions',
}

interface MealItemProps {
  slot: DiningSlot
  selectedFoodId: string | null
  onShowFood: (id: string) => void
}

export function MealItem({ slot, selectedFoodId, onShowFood }: MealItemProps) {
  const lunch = slot.meal === 'Lunch'
  return (
    <div className={cn('rounded-3xl border-2 p-4 sm:p-5', slot.status === 'chosen' ? 'border-solid' : 'border-dashed', lunch ? 'border-gold/60 bg-gold/8' : 'border-accent/50 bg-accent/8')}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className={cn('rounded-full px-3 py-1 font-mono text-[11px] font-bold', lunch ? 'bg-gold text-gold-foreground' : 'bg-accent text-accent-foreground')}>{slot.meal.toUpperCase()}</span>
        <span className="rounded-full border border-border bg-card/80 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">{STATUS_LABEL[slot.status]}</span>
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-primary" />{slot.area}</span>
        <span className="inline-flex items-center gap-1 font-mono"><Clock className="h-3.5 w-3.5 text-accent" />{slot.timeWindow}</span>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{slot.notes}</p>
      <div className="mt-3 space-y-2">
        {slot.options.map((id) => {
          const r = getRestaurant(id)
          const selected = selectedFoodId === r.id
          return (
            <motion.div key={r.id} whileHover={{ y: -2 }} className={cn('rounded-2xl bg-card/95 p-3.5 text-xs shadow-xs ring-1 transition', selected ? 'ring-2 ring-primary' : 'ring-border')}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h4 className="flex items-center gap-1.5 font-display text-base font-semibold text-foreground"><Utensils className="h-4 w-4 shrink-0 text-accent" />{r.name}</h4>
                  <div className="mt-0.5 text-muted-foreground">{r.cuisine}</div>
                </div>
              </div>
              <div className="mt-1.5 text-muted-foreground"><MapPin className="mr-1 inline h-3 w-3 text-primary" />{r.address}{r.approxPin && ' (map pin is approximate)'}</div>
              <div className="mt-0.5 text-muted-foreground"><Clock className="mr-1 inline h-3 w-3 text-accent" />{r.hours}</div>
              <p className="mt-1.5 leading-relaxed text-foreground/85">{r.note}</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {r.inHotel ? (
                  <span className="rounded-full bg-secondary px-3 py-1.5 font-semibold text-muted-foreground">At the hotel (see the hotel pin)</span>
                ) : (
                  <button type="button" onClick={() => onShowFood(r.id)} className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-2.5 font-semibold text-primary-foreground transition hover:opacity-90 cursor-pointer"><MapIcon className="h-3.5 w-3.5" />Show on map</button>
                )}
                <a href={buildGoogleMapsUrl(r.name, r.coords)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-2.5 font-semibold text-foreground transition hover:bg-secondary"><ExternalLink className="h-3.5 w-3.5" />Google Maps</a>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export function FlightItem({ flight, mode, onSelect }: { flight: FlightLeg; mode: 'arrive' | 'depart'; onSelect: () => void }) {
  const arriving = mode === 'arrive'
  const Icon = arriving ? PlaneLanding : PlaneTakeoff
  return (
    <motion.div whileHover={{ y: -3 }} onClick={onSelect} className="flex cursor-pointer overflow-hidden rounded-3xl bg-card shadow-lg ring-1 ring-border">
      <div className="flex w-24 shrink-0 flex-col items-center justify-center gap-1 py-4" style={{ background: SCOOT_YELLOW }}>
        <ScootPlane className="w-[4.5rem]" flip={!arriving} />
        <span className="font-mono text-sm font-bold text-black">{flight.flightNumber}</span>
      </div>
      <div className="flex-1 border-l-2 border-dashed border-border p-4">
        <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
          <Icon className="h-4 w-4" />
          {arriving ? 'Landing in Da Nang' : 'Departing Da Nang'}
        </div>
        <div className="mt-1.5 flex items-center gap-3 font-mono text-2xl font-bold text-foreground">
          {flight.fromCode}<span className="text-sm text-muted-foreground">{flight.fromTime}</span>
          <span className="text-accent">→</span>
          {flight.toCode}<span className="text-sm text-muted-foreground">{flight.toTime}</span>
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground">{flight.notes}</p>
      </div>
    </motion.div>
  )
}

export function QuietItem({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="rounded-2xl bg-secondary/60 px-4 py-3">
      <div className="text-sm font-semibold text-foreground">{title}</div>
      <p className="mt-0.5 text-xs text-muted-foreground">{detail}</p>
    </div>
  )
}
