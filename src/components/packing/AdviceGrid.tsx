import { motion } from 'motion/react'
import { Sparkles } from 'lucide-react'
import { ADVICE } from '@/data/packing/advice'
import type { Signals } from '@/data/packing/plan'
import { ItemArt } from './art/ItemArt'

export function AdviceGrid({ signals }: { signals: Signals | null }) {
  return (
    <section>
      <div className="flex items-end justify-between gap-3">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Trip-smart advice</span>
          <h2 className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">What matters for this trip</h2>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ADVICE.map((a, i) => {
          const live = a.trigger && signals ? signals[a.trigger] : null
          return (
            <motion.article
              key={a.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: (i % 3) * 0.07, type: 'spring', stiffness: 150, damping: 18 }}
              whileHover={{ y: -4 }}
              className="relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <motion.div whileHover={{ rotate: [0, -8, 8, 0] }} className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary to-secondary/40">
                  <ItemArt kind={a.art} size={52} />
                </motion.div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{a.days}</span>
                  <h3 className="font-display text-lg font-semibold leading-snug text-foreground">{a.title}</h3>
                </div>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-foreground/85">{a.body}</p>
              {a.items && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {a.items.map((n) => <span key={n} className="rounded-full bg-secondary px-2.5 py-1 text-[11px] text-foreground/85">{n}</span>)}
                </div>
              )}
              {live !== null && (
                <span className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${live ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300' : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'}`}>
                  <Sparkles className="h-3 w-3" />{live ? 'Forecast says yes' : 'Forecast looks fine'}
                </span>
              )}
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
