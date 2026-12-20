import { motion } from 'motion/react'
import { Building2, CalendarClock, MapPin } from 'lucide-react'
import { TRIP_DAYS } from '@/data/itinerary'
import { STAY_INFO } from '@/data/stay'
import type { TripView } from '@/types/trip'
import { DayCard } from './DayCard'
import { OverallCard } from './OverallCard'
import { FlightTickets } from '@/components/hero/FlightTickets'
import { CashSummaryCard } from '@/components/cash/CashSummaryCard'

interface JourneyViewProps {
  onNavigate: (view: TripView) => void
  onShowStay: () => void
}

export function JourneyView({ onNavigate, onShowStay }: JourneyViewProps) {
  return (
    <div className="space-y-10">
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Day by day</span>
        <h2 className="mt-1 font-display text-3xl font-semibold text-foreground sm:text-4xl">Where do you want to start?</h2>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Open a day to see the stops in order, with meals and travel in between. Or open Overall to see every place at once.
        </p>
      </div>

      <motion.div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }}
      >
        {TRIP_DAYS.map((day) => (
          <DayCard key={day.id} day={day} onOpen={() => onNavigate(day.id)} />
        ))}
        <OverallCard onOpen={() => onNavigate('all')} />
      </motion.div>

      <CashSummaryCard />

      <section className="space-y-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Your flights</span>
          <h2 className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">Scoot, Singapore and Da Nang</h2>
        </div>
        <FlightTickets />
      </section>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col gap-4 rounded-3xl border border-border bg-card/90 p-6 shadow-sm md:flex-row md:items-center md:justify-between"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/12 text-primary">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-xl font-semibold text-foreground">{STAY_INFO.name}</h3>
              <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
                {STAY_INFO.isConfirmed ? 'Confirmed' : 'Placeholder'}
              </span>
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {STAY_INFO.area}
            </p>
            <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><CalendarClock className="h-3.5 w-3.5 text-primary" />In {STAY_INFO.checkIn}</span>
              <span className="inline-flex items-center gap-1.5"><CalendarClock className="h-3.5 w-3.5 text-accent" />Out {STAY_INFO.checkOut}</span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onShowStay}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:opacity-90 cursor-pointer"
        >
          <MapPin className="h-4 w-4" />
          Show base on map
        </button>
      </motion.section>
    </div>
  )
}
