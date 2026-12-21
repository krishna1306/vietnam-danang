import { Suspense, lazy, useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { PlaneLanding, PlaneTakeoff, RotateCcw } from 'lucide-react'
import type { PackMode } from '@/hooks/usePackingState'
import { cn } from '@/lib/utils'
import { ForecastStrip } from './ForecastStrip'
import { ProgressRing } from './ProgressRing'
import { burst } from './burst'

const Suitcase3D = lazy(() => import('./Suitcase3D'))

interface PackingHeroProps {
  mode: PackMode
  onMode: (m: PackMode) => void
  done: number
  total: number
  onReset: () => void
}

const MODES: Array<{ id: PackMode; label: string; sub: string; icon: typeof PlaneTakeoff }> = [
  { id: 'out', label: 'Singapore to Da Nang', sub: 'Pack at home', icon: PlaneTakeoff },
  { id: 'back', label: 'Da Nang to Singapore', sub: 'Pack at the hotel', icon: PlaneLanding },
]

export function PackingHero({ mode, onMode, done, total, onReset }: PackingHeroProps) {
  const ring = useRef<HTMLDivElement>(null)
  const wasDone = useRef(false)
  const complete = total > 0 && done >= total

  useEffect(() => {
    if (complete && !wasDone.current && ring.current) burst(ring.current)
    wasDone.current = complete
  }, [complete])

  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0D5C63] via-[#157A8C] to-[#1B8A8F] p-6 text-white shadow-xl sm:p-8">
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#FFD90F]/20 blur-3xl" />
      <div className="relative grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-center">
        <div className="min-w-0">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD90F]">Packing</span>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-tight sm:text-5xl">Pack it right, forget nothing</h1>
          <p className="mt-2 max-w-xl text-sm text-white/85">Built from your own inventory, the live forecast and what you will do each day. Tick items as they go in.</p>
          <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Packing direction">
            {MODES.map((m) => (
              <button key={m.id} type="button" role="tab" aria-selected={mode === m.id} onClick={() => onMode(m.id)} className={cn('relative flex items-center gap-2 rounded-2xl px-4 py-2.5 text-left transition cursor-pointer', mode === m.id ? 'text-[#0D5C63]' : 'bg-white/10 text-white hover:bg-white/20')}>
                {mode === m.id && <motion.span layoutId="pack-mode" className="absolute inset-0 rounded-2xl bg-white shadow-lg" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                <m.icon className="relative h-5 w-5" />
                <span className="relative"><span className="block text-sm font-bold leading-tight">{m.label}</span><span className="block text-[11px] opacity-75">{m.sub}</span></span>
              </button>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-5">
            <div ref={ring}><ProgressRing done={done} total={total} /></div>
            <div className="text-sm">
              <div className="font-display text-xl font-semibold">{complete ? 'Everything is packed' : `${total - done} to go`}</div>
              <p className="mt-0.5 text-white/80">{mode === 'out' ? 'Required items only. Optional ones are extra.' : 'Sweep the room before you leave.'}</p>
              <button type="button" onClick={onReset} className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-2 text-xs font-semibold transition hover:bg-white/25 cursor-pointer"><RotateCcw className="h-3 w-3" />Start over</button>
            </div>
          </div>
        </div>
        <div className="min-w-0 space-y-4">
          <div className="h-52 sm:h-60">
            <Suspense fallback={null}>
              <Suitcase3D progress={total ? done / total : 0} />
            </Suspense>
          </div>
          <ForecastStrip />
        </div>
      </div>
    </section>
  )
}
