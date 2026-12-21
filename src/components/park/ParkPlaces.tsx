import { useState } from 'react'
import { Check } from 'lucide-react'
import type { ParkGuide, ParkKind, ParkLevel } from '@/types/trip'
import { cn } from '@/lib/utils'
import { EffortBadge } from './ParkPanels'
import { KIND_META } from './parkPins'

const LEVELS: Array<{ id: ParkLevel; label: string }> = [
  { id: 'base', label: 'Base and arrival' },
  { id: 'mid', label: 'Golden Bridge level' },
  { id: 'summit', label: 'Summit and French Village' },
]

export function PlacesPanel({ guide, selectedId, onSelect }: { guide: ParkGuide; selectedId: string | null; onSelect: (id: string) => void }) {
  const [kind, setKind] = useState<ParkKind | 'all'>('all')
  const [easyOnly, setEasyOnly] = useState(false)
  const kinds = [...new Set(guide.points.map((p) => p.kind))]
  const visible = guide.points.filter((p) => (kind === 'all' || p.kind === kind) && (!easyOnly || p.effort !== 'hard'))
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setKind('all')} className={cn('rounded-full px-3.5 py-2 text-xs font-semibold ring-1 cursor-pointer', kind === 'all' ? 'bg-primary text-primary-foreground ring-primary' : 'bg-card text-muted-foreground ring-border')}>All</button>
        {kinds.map((k) => (
          <button key={k} type="button" onClick={() => setKind(k)} className={cn('rounded-full px-3.5 py-2 text-xs font-semibold ring-1 cursor-pointer', kind === k ? 'text-white ring-transparent' : 'bg-card text-muted-foreground ring-border')} style={kind === k ? { background: KIND_META[k].color } : undefined}>{KIND_META[k].label}</button>
        ))}
      </div>
      <label className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
        <input type="checkbox" checked={easyOnly} onChange={(e) => setEasyOnly(e.target.checked)} className="h-4 w-4 accent-[var(--primary)]" />
        Hide places with stairs or steep paths (better for your mother and daughter)
      </label>
      {LEVELS.map((lv) => {
        const items = visible.filter((p) => p.level === lv.id)
        if (items.length === 0) return null
        return (
          <div key={lv.id}>
            <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{lv.label}</h4>
            <ul className="space-y-1.5">
              {items.map((p) => {
                const meta = KIND_META[p.kind]
                return (
                  <li key={p.id}>
                    <button type="button" onClick={() => onSelect(p.id)} className={cn('flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition cursor-pointer', selectedId === p.id ? 'border-primary bg-primary/10' : 'border-border bg-card hover:border-primary/40')}>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white" style={{ background: meta.color }}><meta.icon className="h-4 w-4" /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-foreground">{p.name}</span>
                        <span className="block truncate text-[11px] text-muted-foreground">{p.time ?? meta.label}</span>
                      </span>
                      <EffortBadge effort={p.effort} />
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

export function FamilyPanel({ guide }: { guide: ParkGuide }) {
  return (
    <div className="space-y-4">
      <ul className="space-y-2">
        {guide.forFamily.map((t) => (
          <li key={t} className="flex gap-2.5 rounded-xl border border-border bg-card p-3 text-sm leading-relaxed text-foreground/90"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />{t}</li>
        ))}
      </ul>
      <div className="rounded-2xl bg-secondary/60 p-4 text-xs leading-relaxed text-muted-foreground">
        <div className="font-semibold text-foreground">Sources and checks</div>
        <p className="mt-1">{guide.checked}</p>
        <ul className="mt-2 list-disc space-y-0.5 pl-4">{guide.sources.map((s) => <li key={s}>{s}</li>)}</ul>
        <a href={guide.officialMap.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground">Open {guide.officialMap.label}</a>
      </div>
    </div>
  )
}
