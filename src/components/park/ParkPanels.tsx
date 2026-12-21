import { motion } from 'motion/react'
import { AlertTriangle, ArrowRight, CableCar, CloudRain, Footprints, MapPin, Umbrella } from 'lucide-react'
import type { Effort, ParkGuide, ParkPoint } from '@/types/trip'
import { cn } from '@/lib/utils'
import { KIND_META } from './parkPins'

const EFFORT: Record<Effort, { label: string; cls: string }> = {
  easy: { label: 'Easy', cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' },
  moderate: { label: 'Some effort', cls: 'bg-amber-500/20 text-amber-800 dark:text-amber-300' },
  hard: { label: 'Stairs or steep', cls: 'bg-rose-500/15 text-rose-700 dark:text-rose-300' },
}
const RAINY = { covered: 'Covered', indoor: 'Indoor', exposed: 'Open air' } as const

export function EffortBadge({ effort }: { effort?: Effort }) {
  if (!effort) return null
  const e = EFFORT[effort]
  return <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold', e.cls)}><Footprints className="h-3 w-3" />{e.label}</span>
}

export function PointCard({ point, onClose }: { point: ParkPoint; onClose: () => void }) {
  const meta = KIND_META[point.kind]
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-primary/40 bg-card p-4 shadow-lg">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: meta.color }}>{meta.label}</span>
          <h3 className="font-display text-lg font-semibold leading-snug text-foreground">{point.name}</h3>
        </div>
        <button type="button" onClick={onClose} className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground cursor-pointer">Close</button>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <EffortBadge effort={point.effort} />
        {point.rainy && <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-700 dark:text-sky-300"><Umbrella className="h-3 w-3" />{RAINY[point.rainy]}</span>}
        {point.time && <span className="rounded-full bg-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground">{point.time}</span>}
        {point.fee && <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground">{point.fee}</span>}
        {point.approx && <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground">Pin is approximate</span>}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-foreground/90">{point.blurb}</p>
      {point.effortNote && <p className="mt-1.5 text-xs text-muted-foreground"><strong className="text-foreground">For your group:</strong> {point.effortNote}</p>}
      {point.tips && <ul className="mt-2 space-y-1 text-xs text-foreground/85">{point.tips.map((t) => <li key={t} className="flex gap-1.5"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{t}</li>)}</ul>}
    </motion.div>
  )
}

interface RouteProps {
  guide: ParkGuide
  activeId: string | null
  onSelect: (pointId: string) => void
}

export function RoutePanel({ guide, activeId, onSelect }: RouteProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {guide.alerts.map((a) => (
          <div key={a} className="flex gap-2 rounded-xl bg-amber-500/12 p-3 text-xs leading-relaxed text-foreground/90"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />{a}</div>
        ))}
      </div>
      <ol className="space-y-2.5">
        {guide.steps.map((s, i) => (
          <motion.li key={s.n} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
            <button type="button" onClick={() => onSelect(s.pointId)} className={cn('flex w-full gap-3 rounded-2xl border p-3 text-left transition cursor-pointer', activeId === s.pointId ? 'border-primary bg-primary/10' : 'border-border bg-card hover:border-primary/40', s.skip && 'opacity-80')}>
              <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold text-white', s.skip ? 'bg-slate-500' : 'bg-[#E4572E]')}>{s.n}</span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="font-mono text-[11px] font-bold text-primary">{s.clock}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">{s.duration}</span>
                  {s.ride && <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-700 dark:text-sky-300"><CableCar className="h-3 w-3" />Cable car</span>}
                  {s.skip && <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">Optional, skip for now</span>}
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-foreground">{s.title}</span>
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{s.why}</span>
                <span className="mt-1.5 block rounded-lg bg-secondary/60 px-2.5 py-1.5 text-xs leading-relaxed text-foreground/90"><strong>Your group:</strong> {s.family}</span>
              </span>
            </button>
          </motion.li>
        ))}
      </ol>
      <div className="space-y-2">
        <h3 className="font-display text-base font-semibold text-foreground">If plans change</h3>
        {guide.alternatives.map((a) => (
          <div key={a.title} className="rounded-xl border border-border bg-card p-3 text-xs"><div className="flex items-center gap-1.5 font-semibold text-foreground"><ArrowRight className="h-3.5 w-3.5 text-primary" />{a.title}</div><p className="mt-1 leading-relaxed text-muted-foreground">{a.detail}</p></div>
        ))}
      </div>
    </div>
  )
}

export function ArrivalPanel({ guide, onSelect }: { guide: ParkGuide; onSelect: (pointId: string) => void }) {
  return (
    <ol className="space-y-3">
      {guide.arrival.map((a, i) => (
        <li key={a.title} className="flex gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-primary-foreground">{i + 1}</span>
          <div className="min-w-0 rounded-2xl border border-border bg-card p-3">
            <h4 className="text-sm font-semibold text-foreground">{a.title}</h4>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{a.detail}</p>
            {a.pointId && <button type="button" onClick={() => onSelect(a.pointId!)} className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground cursor-pointer"><MapPin className="h-3.5 w-3.5" />Show on map</button>}
          </div>
        </li>
      ))}
    </ol>
  )
}

export function LinesPanel({ guide, focusId, onFocus }: { guide: ParkGuide; focusId: string | null; onFocus: (id: string | null) => void }) {
  return (
    <div className="space-y-2.5">
      <p className="text-xs text-muted-foreground">Tap a line to highlight it on the map. Recommended lines for your group are marked.</p>
      {guide.lines.map((l) => (
        <button key={l.id} type="button" onClick={() => onFocus(focusId === l.id ? null : l.id)} className={cn('w-full rounded-2xl border p-3 text-left transition cursor-pointer', focusId === l.id ? 'border-primary bg-primary/10' : 'border-border bg-card')}>
          <div className="flex items-center gap-2">
            <span className="h-3 w-8 rounded-full" style={{ background: l.color }} />
            <span className="text-sm font-semibold text-foreground">{l.name}</span>
            {l.recommended && <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">Recommended</span>}
            <span className="ml-auto font-mono text-[11px] text-muted-foreground">{l.minutes}</span>
          </div>
          <div className="mt-1 text-[11px] text-muted-foreground">{l.from} to {l.to}</div>
          <p className="mt-1 text-xs leading-relaxed text-foreground/85">{l.note}</p>
        </button>
      ))}
      <p className="flex gap-2 rounded-xl bg-sky-500/10 p-3 text-xs text-foreground/90"><CloudRain className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />There is also a Hoi An 2 to Moon Kingdom line near the Lunar Castle, not needed on this plan.</p>
    </div>
  )
}
