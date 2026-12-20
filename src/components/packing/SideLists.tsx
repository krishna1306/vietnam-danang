import { useState } from 'react'
import { motion } from 'motion/react'
import { Check, ChevronDown } from 'lucide-react'
import { EXTRAS, SWEEP } from '@/data/packing/advice'
import type { Signals } from '@/data/packing/plan'
import type { PlannedItem } from '@/data/packing/types'
import { cn } from '@/lib/utils'
import { ItemArt, artKindFor } from './art/ItemArt'
import { burst } from './burst'

interface MiniProps {
  id: string
  art: string
  title: string
  hint: string
  checked: boolean
  tag?: string
  onToggle: (id: string) => void
}

function Mini({ id, art, title, hint, checked, tag, onToggle }: MiniProps) {
  return (
    <motion.button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={(e) => {
        if (!checked) burst(e.currentTarget)
        onToggle(id)
      }}
      whileTap={{ scale: 0.97 }}
      whileHover={{ y: -3 }}
      className={cn('flex items-start gap-3 rounded-2xl border p-3 text-left shadow-sm transition-colors cursor-pointer', checked ? 'border-emerald-500/60 bg-emerald-500/10' : 'border-border bg-card')}
    >
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-secondary to-secondary/40">
        <ItemArt kind={art} size={44} dim={checked} />
        {checked && <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white"><Check className="h-3 w-3" strokeWidth={3} /></span>}
      </span>
      <span className="min-w-0">
        <span className={cn('block text-sm font-semibold text-foreground', checked && 'line-through')}>{title}</span>
        <span className="mt-0.5 block text-[11.5px] leading-snug text-muted-foreground">{hint}</span>
        {tag && <span className="mt-1 inline-block rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-700 dark:text-sky-300">{tag}</span>}
      </span>
    </motion.button>
  )
}

interface ListProps {
  checks: Record<string, boolean>
  onToggle: (id: string) => void
}

export function SweepList({ checks, onToggle }: ListProps) {
  return (
    <section>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Before you leave the room</span>
      <h2 className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">Hotel sweep</h2>
      <p className="mt-1 text-sm text-muted-foreground">Walk the room once, in this order. Most forgotten things are in these eight places.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SWEEP.map((s) => <Mini key={s.id} id={`sweep:${s.id}`} art={s.art} title={s.name} hint={s.hint} checked={!!checks[`sweep:${s.id}`]} onToggle={onToggle} />)}
      </div>
    </section>
  )
}

export function ExtrasList({ checks, onToggle, signals }: ListProps & { signals: Signals | null }) {
  return (
    <section>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Not in your inventory</span>
      <h2 className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">Worth adding</h2>
      <p className="mt-1 text-sm text-muted-foreground">Gaps I noticed against this itinerary and forecast. Buy or borrow them before you fly.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {EXTRAS.map((e) => <Mini key={e.id} id={`extra:${e.id}`} art={e.art} title={e.name} hint={e.why} checked={!!checks[`extra:${e.id}`]} tag={e.trigger && signals?.[e.trigger] ? 'Forecast says yes' : undefined} onToggle={onToggle} />)}
      </div>
    </section>
  )
}

export function LeftHome({ items }: { items: PlannedItem[] }) {
  const [open, setOpen] = useState(false)
  return (
    <section className="rounded-3xl border border-border bg-card/70 p-5">
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between text-left cursor-pointer">
        <span>
          <span className="block font-display text-xl font-semibold text-foreground">Staying home ({items.length})</span>
          <span className="block text-sm text-muted-foreground">Everything in your inventory that this trip does not need, with the reason.</span>
        </span>
        <ChevronDown className={cn('h-5 w-5 text-muted-foreground transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {items.map((i) => (
            <li key={i.id} className="flex items-center gap-3 rounded-xl bg-secondary/50 p-2.5">
              <ItemArt kind={artKindFor(i.name)} size={36} dim />
              <span className="min-w-0 text-xs"><span className="block font-semibold text-foreground">{i.name}</span><span className="block text-muted-foreground">{i.plan.why}</span></span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
