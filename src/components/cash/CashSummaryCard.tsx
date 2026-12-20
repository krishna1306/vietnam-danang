import { useEffect, useRef } from 'react'
import { animate } from 'animejs'
import { motion } from 'motion/react'
import { ArrowRight, Wallet } from 'lucide-react'
import { useCash } from '@/context/CashContext'
import { formatVnd, partyLabel } from '@/lib/cash'

export const roundUp = (value: number) => Math.ceil(value / 100000) * 100000

export function CashSummaryCard() {
  const { grandTotal, party, trip, bufferTotal, dayTotals, setOpen } = useCash()
  const ref = useRef<HTMLSpanElement>(null)
  const total = roundUp(grandTotal)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const counter = { n: 0 }
    const anim = animate(counter, { n: total, duration: 1200, ease: 'outExpo', onUpdate: () => { el.textContent = new Intl.NumberFormat('en-US').format(Math.round(counter.n)) } })
    return () => {
      anim.revert()
    }
  }, [total])

  return (
    <motion.button
      type="button"
      onClick={() => setOpen(true)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="group flex w-full flex-col gap-4 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0D5C63] to-[#157A8C] p-6 text-left text-white shadow-xl sm:flex-row sm:items-center sm:justify-between cursor-pointer"
    >
      <div className="flex items-start gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15"><Wallet className="h-7 w-7" /></span>
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFD90F]">Total cash to carry</div>
          <div className="mt-1 font-display text-3xl font-semibold sm:text-4xl">
            <span ref={ref}>0</span> <span className="text-lg font-normal text-white/80">VND</span>
          </div>
          <p className="mt-1 text-sm text-white/80">
            For {partyLabel(party)}: {formatVnd(trip.required)} in attraction tickets plus {formatVnd(bufferTotal)} backup for souvenirs, street food and surprises.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {dayTotals.filter((d) => d.required > 0).map((d) => (
              <span key={d.id} className="rounded-full bg-white/15 px-2.5 py-1 font-mono text-[11px]">{d.label}: <strong>{formatVnd(d.required)}</strong></span>
            ))}
          </div>
        </div>
      </div>
      <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0D5C63] transition-transform group-hover:translate-x-1">
        See the breakdown
        <ArrowRight className="h-4 w-4" />
      </span>
    </motion.button>
  )
}
