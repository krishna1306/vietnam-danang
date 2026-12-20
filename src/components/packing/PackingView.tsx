import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { Search } from 'lucide-react'
import { SWEEP } from '@/data/packing/advice'
import { SYNCED_AT, planItems } from '@/data/packing/plan'
import type { Owner, PlannedItem } from '@/data/packing/types'
import { useWeather } from '@/context/WeatherContext'
import { usePackingState, type PackMode } from '@/hooks/usePackingState'
import { tripSignals } from '@/lib/packingWeather'
import { cn } from '@/lib/utils'
import { AdviceGrid } from './AdviceGrid'
import { ItemArt } from './art/ItemArt'
import { ItemCard } from './ItemCard'
import { PackingHero } from './PackingHero'
import { ExtrasList, LeftHome, SweepList } from './SideLists'

const BAG_ORDER = ['Check-In', 'Hand Carry (Small)', 'Laptop Bag', 'Digital', 'Unassigned']
const BAG_ART: Record<string, string> = { 'Check-In': 'box', 'Hand Carry (Small)': 'bag', 'Laptop Bag': 'tablet', Digital: 'document' }
const CATEGORY_ORDER = ['Pre-Flight', 'ID', 'Money', 'Clothes', 'Footwear', 'Swimming', 'Beach', 'Weather', 'Fashion', 'Electronics', 'Photography', 'Toiletries', 'Gym', 'Baby', 'Others']
const OWNERS: Array<{ id: Owner | 'all'; label: string }> = [
  { id: 'all', label: 'Everyone' },
  { id: 'me', label: 'Mine' },
  { id: 'shared', label: 'Shared' },
  { id: 'family', label: 'Family' },
]

const rank = (c: string) => (CATEGORY_ORDER.indexOf(c) + 99) % 99

export default function PackingView() {
  const { data } = useWeather()
  const { checks, toggle, reset } = usePackingState()
  const [mode, setMode] = useState<PackMode>('out')
  const [owner, setOwner] = useState<Owner | 'all'>('all')
  const [query, setQuery] = useState('')
  const [showOptional, setShowOptional] = useState(true)

  const signals = useMemo(() => tripSignals(data), [data])
  const all = useMemo(() => planItems(signals), [signals])
  const required = all.filter((i) => i.plan.decision === 'pack')
  const staying = all.filter((i) => i.plan.decision === 'skip')
  const modeChecks = checks[mode]

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return all.filter((i) => i.plan.decision !== 'skip' && (showOptional || i.plan.decision === 'pack') && (owner === 'all' || i.owner === owner) && (!q || i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)))
  }, [all, owner, query, showOptional])

  const bags = useMemo(() => {
    const map = new Map<string, PlannedItem[]>()
    visible.forEach((i) => map.set(i.bag, [...(map.get(i.bag) ?? []), i]))
    return [...map.entries()].sort((a, b) => BAG_ORDER.indexOf(a[0]) - BAG_ORDER.indexOf(b[0]))
  }, [visible])

  const sweepDone = mode === 'back' ? SWEEP.filter((s) => modeChecks[`sweep:${s.id}`]).length : 0
  const done = required.filter((i) => modeChecks[i.id]).length + sweepDone
  const total = required.length + (mode === 'back' ? SWEEP.length : 0)
  const onToggle = (id: string) => toggle(mode, id)

  return (
    <div className="space-y-10">
      <PackingHero mode={mode} onMode={setMode} done={done} total={total} onReset={() => reset(mode)} />
      {mode === 'back' && <SweepList checks={modeChecks} onToggle={onToggle} />}
      {mode === 'out' && <AdviceGrid signals={signals} />}

      <section className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex gap-1.5">
            {OWNERS.map((o) => (
              <button key={o.id} type="button" onClick={() => setOwner(o.id)} aria-pressed={owner === o.id} className={cn('relative rounded-full px-3.5 py-1.5 text-xs font-semibold ring-1 transition cursor-pointer', owner === o.id ? 'text-white ring-primary' : 'bg-card text-muted-foreground ring-border hover:text-foreground')}>
                {owner === o.id && <motion.span layoutId="pack-owner" className="absolute inset-0 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className="relative">{o.label}</span>
              </button>
            ))}
          </div>
          <label className="ml-auto flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-xs ring-1 ring-border">
            <Search className="h-3.5 w-3.5 text-muted-foreground" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find an item" aria-label="Find an item" className="w-32 bg-transparent outline-none placeholder:text-muted-foreground" />
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
            <input type="checkbox" checked={showOptional} onChange={(e) => setShowOptional(e.target.checked)} className="h-4 w-4 accent-[var(--primary)]" />
            Show optional items
          </label>
        </div>

        {bags.map(([bag, items]) => {
          const needed = items.filter((i) => i.plan.decision === 'pack')
          const packed = needed.filter((i) => modeChecks[i.id]).length
          const categories = [...new Set(items.map((i) => i.category))].sort((a, b) => rank(a) - rank(b))
          return (
            <div key={bag} className="rounded-[1.75rem] border border-border bg-card/60 p-4 sm:p-5">
              <header className="mb-4 flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary to-secondary/40"><ItemArt kind={BAG_ART[bag] ?? 'box'} size={40} /></span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-xl font-semibold text-foreground">{items[0].bagLabel}</h3>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary"><motion.div className="h-full rounded-full bg-emerald-500" animate={{ width: `${needed.length ? (packed / needed.length) * 100 : 0}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} /></div>
                </div>
                <span className="font-mono text-xs text-muted-foreground">{packed}/{needed.length} required</span>
              </header>
              <div className="space-y-5">
                {categories.map((cat) => (
                  <div key={cat}>
                    <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{cat}</h4>
                    <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
                      {items.filter((i) => i.category === cat).sort((a, b) => Number(b.plan.decision === 'pack') - Number(a.plan.decision === 'pack')).map((item, idx) => (
                        <ItemCard key={item.id} item={item} checked={!!modeChecks[item.id]} mode={mode} index={idx} onToggle={() => onToggle(item.id)} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
        {bags.length === 0 && <p className="rounded-2xl bg-secondary/50 p-6 text-center text-sm text-muted-foreground">No items match. Try another filter.</p>}
      </section>

      {mode === 'out' && <ExtrasList checks={modeChecks} onToggle={onToggle} signals={signals} />}
      <LeftHome items={staying} />
      <p className="text-center text-[11px] text-muted-foreground">Inventory synced from your own packing database on {new Date(SYNCED_AT).toLocaleDateString()}. Forecast by Open-Meteo.</p>
    </div>
  )
}
