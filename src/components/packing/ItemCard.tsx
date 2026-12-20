import { useRef, type PointerEvent } from 'react'
import { motion } from 'motion/react'
import { AlertTriangle, Check, CloudRain, Sun, Thermometer } from 'lucide-react'
import type { PlannedItem, Trigger } from '@/data/packing/types'
import { cn } from '@/lib/utils'
import { ItemArt, artKindFor } from './art/ItemArt'
import { burst } from './burst'

const TRIGGER_CHIP: Record<Trigger, { label: string; icon: typeof Sun }> = {
  rain: { label: 'Rain', icon: CloudRain },
  cool: { label: 'Cool', icon: Thermometer },
  uv: { label: 'UV', icon: Sun },
  heat: { label: 'Heat', icon: Thermometer },
}
const OWNER_LABEL = { me: 'Mine', shared: 'Shared', family: 'Family' } as const

interface ItemCardProps {
  item: PlannedItem
  checked: boolean
  mode: 'out' | 'back'
  index: number
  onToggle: () => void
}

export function ItemCard({ item, checked, mode, index, onToggle }: ItemCardProps) {
  const tileRef = useRef<HTMLDivElement>(null)
  const { plan } = item
  const optional = plan.decision === 'optional'
  const trigger = plan.trigger ? TRIGGER_CHIP[plan.trigger] : null
  const text = mode === 'back' && plan.back ? plan.back : plan.why

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    const el = tileRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(500px) rotateX(${(-y * 18).toFixed(1)}deg) rotateY(${(x * 22).toFixed(1)}deg) scale(1.08)`
  }
  const untilt = () => {
    if (tileRef.current) tileRef.current.style.transform = ''
  }

  return (
    <motion.button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={`${item.name}${checked ? ', packed' : ''}`}
      onClick={(e) => {
        if (!checked) burst(e.currentTarget.querySelector('[data-tile]') as HTMLElement)
        onToggle()
      }}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: Math.min(index, 8) * 0.04, type: 'spring', stiffness: 160, damping: 18 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        'group relative flex w-full gap-3 rounded-2xl border p-3 text-left shadow-sm transition-colors cursor-pointer',
        checked ? 'border-emerald-500/60 bg-emerald-500/10' : optional ? 'border-dashed border-border bg-card/70' : 'border-border bg-card hover:border-primary/50',
        mode === 'back' && plan.forget && !checked && 'border-amber-500/70 ring-1 ring-amber-500/40'
      )}
    >
      <div
        ref={tileRef}
        data-tile
        onPointerMove={tilt}
        onPointerLeave={untilt}
        className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary to-secondary/40 transition-transform duration-200 ease-out"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <ItemArt kind={artKindFor(item.name)} size={60} dim={checked} />
        <motion.span
          initial={false}
          animate={{ scale: checked ? 1 : 0, rotate: checked ? 0 : -90 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md"
        >
          <Check className="h-4 w-4" strokeWidth={3} />
        </motion.span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <h4 className={cn('text-sm font-semibold leading-snug text-foreground', checked && 'line-through decoration-emerald-500/70')}>{item.name}</h4>
          {plan.qty && <span className="rounded-full bg-primary/15 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">{plan.qty}</span>}
          {item.quantity > 1 && !plan.qty && <span className="rounded-full bg-primary/15 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">x{item.quantity}</span>}
        </div>
        <p className="mt-1 text-[11.5px] leading-snug text-muted-foreground">{text}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-1 text-[10px]">
          {optional && <span className="rounded-full bg-secondary px-2 py-0.5 font-semibold text-muted-foreground">Optional</span>}
          {trigger && <span className="inline-flex items-center gap-0.5 rounded-full bg-sky-500/15 px-2 py-0.5 font-semibold text-sky-700 dark:text-sky-300"><trigger.icon className="h-3 w-3" />{trigger.label}</span>}
          {plan.forget && <span className={cn('inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-semibold', mode === 'back' ? 'animate-pulse bg-amber-500/25 text-amber-700 dark:text-amber-300' : 'bg-amber-500/15 text-amber-700 dark:text-amber-300')}><AlertTriangle className="h-3 w-3" />Often forgotten</span>}
          {item.owner !== 'shared' && <span className="rounded-full bg-secondary px-2 py-0.5 text-muted-foreground">{OWNER_LABEL[item.owner]}</span>}
          {item.inDbTrip && <span className="rounded-full bg-secondary px-2 py-0.5 text-muted-foreground">On your Danang list</span>}
          {plan.use?.slice(0, 3).map((d) => <span key={d} className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-accent">{d}</span>)}
        </div>
      </div>
    </motion.button>
  )
}
