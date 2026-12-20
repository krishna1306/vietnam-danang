import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Baby, Banknote, ChevronDown } from 'lucide-react'
import type { DayMeta } from '@/types/trip'
import { useCash } from '@/context/CashContext'
import { formatVnd, partyLabel } from '@/lib/cash'
import { cn } from '@/lib/utils'

export function CashPanel({ day }: { day: DayMeta }) {
  const [open, setOpen] = useState(false)
  const { trip, party, setOpen: openDrawer } = useCash()
  const today = trip.days.find((d) => d.day.id === day.id)
  if (!today || today.lines.length === 0) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-card/90 px-4 py-3 text-sm text-muted-foreground">
        <Banknote className="h-5 w-5 text-accent" />
        No entry fees today. Keep cash for rides, food and tips.
      </div>
    )
  }

  return (
    <section className="rounded-2xl border border-border bg-card/90 shadow-sm">
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer">
        <span className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent"><Banknote className="h-5 w-5" /></span>
          <span>
            <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Cash for entry fees today</span>
            <span className="block font-display text-2xl font-semibold leading-tight text-foreground">{formatVnd(today.required)}</span>
            <span className="block text-xs text-muted-foreground">
              For {partyLabel(party)}.{today.optional > 0 ? ` Up to ${formatVnd(today.required + today.optional)} with the optional extras.` : ''} Meals and rides are extra.
            </span>
          </span>
        </span>
        <ChevronDown className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-180')} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <ul className="divide-y divide-border border-t border-border px-4 text-sm">
              {today.lines.map((l) => (
                <li key={`${l.place.id}-${l.fee.label}`} className="py-2.5">
                  <div className="flex items-start justify-between gap-4">
                    <span className="min-w-0">
                      <span className="block font-medium text-foreground">{l.place.name}</span>
                      <span className="block text-xs text-muted-foreground">{l.fee.label}{l.fee.optional ? ' (optional)' : ''}: {l.cost.detail}</span>
                    </span>
                    <span className={cn('shrink-0 font-mono text-sm font-semibold', l.fee.optional ? 'text-muted-foreground' : 'text-foreground')}>{formatVnd(l.cost.total)}</span>
                  </div>
                  {l.cost.kidsNote && <p className="mt-1 flex items-start gap-1.5 text-[11px] text-sky-700 dark:text-sky-300"><Baby className="mt-0.5 h-3.5 w-3.5 shrink-0" />{l.cost.kidsNote}</p>}
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between gap-3 px-4 pb-3 pt-2 text-[11px] text-muted-foreground">
              <span>Checked December 2026 from official lists. Confirm at each counter.</span>
              <button type="button" onClick={() => openDrawer(true)} className="font-semibold text-primary underline cursor-pointer">Change travellers</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
