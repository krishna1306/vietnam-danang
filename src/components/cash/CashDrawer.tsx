import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Baby, Minus, Plus, ShieldCheck, Ticket, Users, Wallet, X } from 'lucide-react'
import { BUFFER_ITEMS, useCash } from '@/context/CashContext'
import { formatVnd, partyLabel } from '@/lib/cash'
import { cn } from '@/lib/utils'
import { roundUp } from './CashSummaryCard'

function Stepper({ value, onMinus, onPlus, label }: { value: number; onMinus: () => void; onPlus: () => void; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <button type="button" aria-label={`Decrease ${label}`} onClick={onMinus} className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:bg-secondary cursor-pointer"><Minus className="h-3.5 w-3.5" /></button>
      <span className="w-24 text-right font-mono text-sm font-semibold text-foreground">{formatVnd(value)}</span>
      <button type="button" aria-label={`Increase ${label}`} onClick={onPlus} className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:bg-secondary cursor-pointer"><Plus className="h-3.5 w-3.5" /></button>
    </div>
  )
}

function PartyRow({ icon, label, hint, value, min, max, onChange }: { icon: React.ReactNode; label: string; hint: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2 text-sm font-semibold text-foreground">{icon}<span>{label}<span className="block text-[11px] font-normal text-muted-foreground">{hint}</span></span></span>
      <div className="flex items-center gap-1.5">
        <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card transition hover:bg-secondary disabled:opacity-40 cursor-pointer"><Minus className="h-4 w-4" /></button>
        <span className="w-8 text-center font-mono text-lg font-bold">{value}</span>
        <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card transition hover:bg-secondary disabled:opacity-40 cursor-pointer"><Plus className="h-4 w-4" /></button>
      </div>
    </div>
  )
}

export function CashDrawer() {
  const { open, setOpen, settings, party, setAdults, setChildren, setChildHeight, setIncludeOptional, adjustBuffer, trip, bufferTotal, grandTotal, dayTotals } = useCash()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  const optionalIncluded = settings.includeOptional ? trip.optional : 0

  return (
    <AnimatePresence>
      {open && (
        <motion.div key="cash-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs">
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Cash to carry"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col border-l border-border bg-card text-card-foreground shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 bg-gradient-to-br from-[#0D5C63] to-[#157A8C] p-5 text-white">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15"><Wallet className="h-6 w-6" /></span>
                <div>
                  <h2 className="font-display text-xl font-semibold">Cash to carry</h2>
                  <p className="text-xs text-white/80">Attraction tickets plus a backup, in Vietnamese dong</p>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close cash breakdown" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25 cursor-pointer"><X className="h-4 w-4" /></button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              <section className="space-y-3 rounded-2xl bg-secondary/60 p-4">
                <PartyRow icon={<Users className="h-4 w-4" />} label="Adults" hint="Pay full price" value={settings.adults} min={1} max={6} onChange={setAdults} />
                <PartyRow icon={<Baby className="h-4 w-4" />} label="Children" hint="Many places are free for young children" value={settings.children} min={0} max={4} onChange={setChildren} />
                {settings.children > 0 && (
                  <div>
                    <div className="text-xs font-semibold text-foreground">How tall is your child? (Bà Nà prices by height)</div>
                    <div className="mt-1.5 grid grid-cols-2 gap-2">
                      {([['under1m', 'Under 1 m', 'Bà Nà free'], ['1to1.4m', '1 m to 1.4 m', 'Bà Nà 800,000 VND']] as const).map(([id, label, sub]) => (
                        <button key={id} type="button" aria-pressed={party.childHeight === id} onClick={() => setChildHeight(id)} className={cn('rounded-xl border px-3 py-2 text-left text-xs transition cursor-pointer', party.childHeight === id ? 'border-primary bg-primary/10 text-foreground' : 'border-border bg-card text-muted-foreground')}>
                          <span className="block font-semibold">{label}</span><span className="block">{sub}</span>
                        </button>
                      ))}
                    </div>
                    <p className="mt-1.5 text-[11px] text-muted-foreground">A 4-year-old is often around 100 cm, right on the line. Staff measure her at the gate in shoes, so plan for the higher price unless you have measured her.</p>
                  </div>
                )}
              </section>

              <section>
                <h3 className="font-display text-base font-semibold text-foreground">Cash needed each day</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">Entry fees only, for {partyLabel(party)}.</p>
                <ul className="mt-2 divide-y divide-border rounded-2xl border border-border px-4 text-sm">
                  {dayTotals.map((d) => (
                    <li key={d.id} className="flex items-center justify-between gap-3 py-2">
                      <span className="text-foreground">{trip.days.find((t) => t.day.id === d.id)?.day.dateLabel}</span>
                      <span className="text-right"><span className="font-mono font-semibold text-foreground">{d.required > 0 ? formatVnd(d.required) : 'No fees'}</span>{d.optional > 0 && <span className="block text-[10px] text-muted-foreground">+ up to {formatVnd(d.optional)} optional</span>}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="flex items-center gap-2 font-display text-base font-semibold text-foreground"><Ticket className="h-4 w-4 text-accent" />Attraction tickets, day by day</h3>
                <div className="mt-3 space-y-4">
                  {trip.days.filter((d) => d.lines.length > 0).map((d) => (
                    <div key={d.day.id} className="rounded-2xl border border-border">
                      <div className="flex items-center justify-between rounded-t-2xl px-4 py-2 text-white" style={{ background: `linear-gradient(90deg, ${d.day.gradient[0]}, ${d.day.gradient[1]})` }}>
                        <span className="text-sm font-semibold">{d.day.dateLabel}</span>
                        <span className="font-mono text-sm font-bold">{formatVnd(d.required)}</span>
                      </div>
                      <ul className="divide-y divide-border px-4 text-sm">
                        {d.lines.map((l) => (
                          <li key={`${l.place.id}-${l.fee.label}`} className="py-2">
                            <div className="flex items-start justify-between gap-3">
                              <span className="min-w-0">
                                <span className="block font-medium text-foreground">{l.place.name}</span>
                                <span className="block text-xs text-muted-foreground">{l.fee.label}{l.fee.optional ? ' (optional)' : ''}: {l.cost.detail}</span>
                              </span>
                              <span className={cn('shrink-0 font-mono text-sm font-semibold', l.fee.optional && !settings.includeOptional ? 'text-muted-foreground line-through decoration-1' : 'text-foreground')}>{formatVnd(l.cost.total)}</span>
                            </div>
                            {l.cost.kidsNote && <p className="mt-1 flex items-start gap-1.5 text-[11px] text-sky-700 dark:text-sky-300"><Baby className="mt-0.5 h-3.5 w-3.5 shrink-0" />{l.cost.kidsNote}</p>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <label className="mt-3 flex cursor-pointer items-start gap-3 rounded-2xl border border-border p-3 text-sm">
                  <input type="checkbox" checked={settings.includeOptional} onChange={(e) => setIncludeOptional(e.target.checked)} className="mt-1 h-4 w-4 accent-[var(--primary)]" />
                  <span>
                    <span className="block font-semibold text-foreground">Include the optional extras ({formatVnd(trip.optional)})</span>
                    <span className="block text-xs text-muted-foreground">Âm Phủ Cave, Debay Wine Cellar, Light Museum, slide, Wow Pass, lantern boat and similar. Left out of the total unless ticked.</span>
                  </span>
                </label>
              </section>

              <section>
                <h3 className="flex items-center gap-2 font-display text-base font-semibold text-foreground"><ShieldCheck className="h-4 w-4 text-primary" />Backup cash (per adult)</h3>
                <p className="mt-1 text-xs text-muted-foreground">For things you cannot plan. Each child counts as half an adult here. Adjust the amounts to suit your style.</p>
                <ul className="mt-3 divide-y divide-border rounded-2xl border border-border px-4">
                  {BUFFER_ITEMS.map((b) => (
                    <li key={b.id} className="flex items-center justify-between gap-3 py-3">
                      <span className="min-w-0 text-sm"><span className="block font-medium text-foreground">{b.label}</span><span className="block text-xs text-muted-foreground">{b.hint}</span></span>
                      <Stepper label={b.label} value={settings.buffer[b.id] ?? 0} onMinus={() => adjustBuffer(b.id, -1)} onPlus={() => adjustBuffer(b.id, 1)} />
                    </li>
                  ))}
                </ul>
              </section>

              <p className="text-[11px] leading-relaxed text-muted-foreground">Ticket prices come from official 2026 lists checked in December 2026 and may change. Boat fares are per boat of two. Child prices follow each site's rules and are checked at the gate. Meals are not included, so add cash for any restaurant that does not take cards.</p>
            </div>

            <div className="border-t border-border bg-card p-4 sm:p-5">
              <dl className="hidden space-y-1 text-sm sm:block">
                <div className="flex justify-between"><dt className="text-muted-foreground">Attraction tickets</dt><dd className="font-mono">{formatVnd(trip.required)}</dd></div>
                {optionalIncluded > 0 && <div className="flex justify-between"><dt className="text-muted-foreground">Optional extras</dt><dd className="font-mono">{formatVnd(optionalIncluded)}</dd></div>}
                <div className="flex justify-between"><dt className="text-muted-foreground">Backup cash ({partyLabel(party)})</dt><dd className="font-mono">{formatVnd(bufferTotal)}</dd></div>
              </dl>
              <p className="text-[11px] text-muted-foreground sm:hidden">Tickets {formatVnd(trip.required + optionalIncluded)} + backup {formatVnd(bufferTotal)}</p>
              <div className="flex items-end justify-between sm:mt-3 sm:border-t sm:border-border sm:pt-3">
                <span className="font-display text-lg font-semibold text-foreground">Carry about</span>
                <span className="font-mono text-xl font-bold text-primary sm:text-2xl">{formatVnd(roundUp(grandTotal))}</span>
              </div>
              <p className="mt-1 hidden text-right text-[11px] text-muted-foreground sm:block">Exact total {formatVnd(grandTotal)}, rounded up to the next 100,000</p>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
