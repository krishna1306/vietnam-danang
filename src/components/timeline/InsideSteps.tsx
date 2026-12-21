import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Banknote, ChevronDown, Clock, Utensils } from 'lucide-react'
import type { InsideStop } from '@/types/trip'
import { cn } from '@/lib/utils'

interface InsideStepsProps {
  steps: InsideStop[]
  withStory?: boolean
  accent: string
}

export function InsideSteps({ steps, withStory = false, accent }: InsideStepsProps) {
  const [openStory, setOpenStory] = useState<number | null>(null)
  return (
    <ol className="space-y-0">
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1
        const skipped = step.time.startsWith('Skip')
        const showStory = withStory || openStory === i
        return (
          <li key={step.name} className="relative flex gap-3">
            <div className="flex flex-col items-center">
              <span
                className={cn('z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold text-white', skipped && 'opacity-50')}
                style={{ background: step.diningId ? '#C78A1A' : accent }}
              >
                {step.diningId ? <Utensils className="h-3.5 w-3.5" /> : i + 1}
              </span>
              {!isLast && <span className="w-px flex-1 bg-border" />}
            </div>
            <div className={cn('min-w-0 flex-1 pb-4', skipped && 'opacity-70')}>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-mono text-[11px] font-semibold text-muted-foreground">{step.time}</span>
                <h4 className="text-sm font-semibold text-foreground">{step.name}</h4>
                <span className="font-mono text-[11px] text-muted-foreground">{step.duration}</span>
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{step.detail}</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px]">
                <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-foreground/85">
                  <Banknote className="h-3 w-3 text-accent" />
                  {step.fee}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-foreground/85">
                  <Clock className="h-3 w-3 text-primary" />
                  {step.hours}
                </span>
                {!withStory && (
                  <button type="button" onClick={() => setOpenStory(openStory === i ? null : i)} className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1.5 text-muted-foreground transition hover:text-foreground cursor-pointer">
                    The story
                    <ChevronDown className={cn('h-3 w-3 transition-transform', showStory && 'rotate-180')} />
                  </button>
                )}
              </div>
              <AnimatePresence initial={false}>
                {showStory && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden text-xs leading-relaxed text-foreground/80"
                  >
                    <span className="mt-1.5 block rounded-xl bg-secondary/50 p-2.5">{step.story}</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
