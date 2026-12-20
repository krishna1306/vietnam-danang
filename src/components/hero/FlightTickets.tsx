import { motion } from 'motion/react'
import { Clock, PlaneLanding, PlaneTakeoff } from 'lucide-react'
import { FLIGHTS } from '@/data/flights'
import { SCOOT_YELLOW } from '@/lib/icons'
import { ScootPlane } from './ScootPlane'

export function FlightTickets() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {FLIGHTS.map((f, i) => {
        const Icon = f.direction === 'outbound' ? PlaneTakeoff : PlaneLanding
        return (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, y: 28, rotate: i === 0 ? -1.2 : 1.2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '0px 0px -80px 0px' }}
            transition={{ type: 'spring', stiffness: 160, damping: 18, delay: i * 0.12 }}
            whileHover={{ y: -6, rotate: i === 0 ? -0.6 : 0.6 }}
            className="group relative flex overflow-hidden rounded-2xl bg-card text-left shadow-xl ring-1 ring-border"
          >
            <div className="flex w-24 shrink-0 flex-col items-center justify-between py-4 sm:w-28" style={{ background: SCOOT_YELLOW }}>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-black/70">Scoot</span>
              <ScootPlane className="w-20 -rotate-12 drop-shadow-md sm:w-24" flip={f.direction === 'return'} />
              <span className="font-mono text-lg font-bold text-black">{f.flightNumber}</span>
            </div>

            <div className="relative flex-1 border-l-2 border-dashed border-border p-4 sm:p-5">
              <span className="absolute -left-[9px] -top-[9px] h-4 w-4 rounded-full bg-background" />
              <span className="absolute -bottom-[9px] -left-[9px] h-4 w-4 rounded-full bg-background" />

              <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-mono font-semibold uppercase tracking-wider text-foreground">
                  <Icon className="h-4 w-4 text-accent" />
                  {f.direction === 'outbound' ? 'Outbound' : 'Return'}
                </span>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 font-mono">{f.dateLabel}</span>
              </div>

              <div className="mt-3 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-3xl font-bold leading-none text-foreground">{f.fromCode}</div>
                  <div className="mt-1 text-sm font-semibold text-foreground">{f.fromTime}</div>
                  <div className="text-[11px] text-muted-foreground">{f.fromCity} · {f.fromTz}</div>
                </div>
                <div className="flex flex-1 flex-col items-center px-1">
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {f.duration}
                  </span>
                  <div className="relative my-1.5 h-px w-full bg-border">
                    <span className="absolute -top-[3px] left-0 h-[7px] w-[7px] rounded-full bg-foreground" />
                    <span className="absolute -top-[3px] right-0 h-[7px] w-[7px] rounded-full bg-accent" />
                    <motion.span
                      className="absolute -top-[3px] h-[7px] w-[7px] rounded-full"
                      style={{ background: SCOOT_YELLOW }}
                      animate={{ left: ['0%', '100%'] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </div>
                  <span className="text-[11px] text-muted-foreground">non-stop</span>
                </div>
                <div className="text-right">
                  <div className="font-mono text-3xl font-bold leading-none text-foreground">{f.toCode}</div>
                  <div className="mt-1 text-sm font-semibold text-foreground">{f.toTime}</div>
                  <div className="text-[11px] text-muted-foreground">{f.toCity} · {f.toTz}</div>
                </div>
              </div>

              <div
                aria-hidden
                className="mt-4 h-5 w-full opacity-60"
                style={{ backgroundImage: 'repeating-linear-gradient(90deg, var(--foreground) 0 2px, transparent 2px 4px, var(--foreground) 4px 5px, transparent 5px 8px)' }}
              />
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
