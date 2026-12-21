import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Banknote,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  Lightbulb,
  ListOrdered,
  MapPin,
  CalendarCheck,
  Compass,
  Sparkles,
  Ticket,
  X,
} from 'lucide-react'
import type { Place } from '@/types/trip'
import { getDay, getPlaceAppearances } from '@/lib/trip'
import { formatVnd } from '@/lib/cash'
import { useParkGuide } from '@/context/ParkGuideContext'
import { PlaceWeatherPanel } from '@/components/weather/PlaceWeather'
import { InsideSteps } from '@/components/timeline/InsideSteps'
import { buildGoogleMapsUrl, cn } from '@/lib/utils'

interface PlaceDetailDrawerProps {
  place: Place | null
  onClose: () => void
  isIconSpotted: (placeId: string, iconTitle: string) => boolean
  onToggleSpottedIcon: (placeId: string, iconTitle: string) => void
}

export function PlaceDetailDrawer({
  place,
  onClose,
  isIconSpotted,
  onToggleSpottedIcon,
}: PlaceDetailDrawerProps) {
  const parkGuide = useParkGuide()
  useEffect(() => {
    if (!place) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [place, onClose])

  return (
    <AnimatePresence>
      {place && (
        <motion.div
          key="place-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
        >
          <motion.aside
            key={place.id}
            role="dialog"
            aria-modal="true"
            aria-label={`${place.name} guide`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-border bg-card text-card-foreground shadow-2xl"
          >
            <div className="relative h-64 w-full shrink-0 bg-muted sm:h-72">
              <img
                src={place.image}
                alt={place.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/20" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close place guide"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="font-mono text-xs text-white/80">{place.vietnameseName}</span>
                <h2 className="mt-0.5 font-display text-2xl font-semibold sm:text-3xl">
                  {place.name}
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-white/85">
                  <MapPin className="h-3.5 w-3.5" />
                  {place.area}
                </p>
              </div>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                <span>Photo: {place.imageCredit}</span>
                <span className="font-mono">
                  {place.coords[1].toFixed(4)}°N, {place.coords[0].toFixed(4)}°E
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={buildGoogleMapsUrl(place.name, place.coords)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary px-4 py-2 text-xs font-semibold text-foreground transition hover:bg-secondary/80"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open in Google Maps
                </a>
                {place.deepDive && (
                  <button type="button" onClick={() => parkGuide.open(place)} className="inline-flex items-center gap-1.5 rounded-xl bg-[#E4572E] px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110 cursor-pointer">
                    <Compass className="h-3.5 w-3.5" />
                    Deep dive map
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {getPlaceAppearances(place.id).length === 0 && (
                  <span className="rounded-full border border-dashed border-border px-3 py-1 font-mono text-[11px] text-muted-foreground">Optional add-on, not scheduled</span>
                )}
                {getPlaceAppearances(place.id).map((a) => {
                  const day = getDay(a.dayId)
                  return (
                    <span key={a.dayId} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold text-white" style={{ background: `linear-gradient(90deg, ${day.gradient[0]}, ${day.gradient[1]})` }}>
                      <CalendarCheck className="h-3.5 w-3.5" />
                      {day.dateLabel} · {a.time}
                    </span>
                  )
                })}
              </div>

              {getPlaceAppearances(place.id).filter((a) => a.until).length > 0 && (
                <section>
                  <h3 className="font-display text-base font-semibold text-foreground">Live forecast for your visit</h3>
                  <div className="mt-2 space-y-2">
                    {getPlaceAppearances(place.id).filter((a) => a.until).map((a) => (
                      <div key={a.dayId}>
                        <div className="mb-1 font-mono text-[11px] text-muted-foreground">{getDay(a.dayId).dateLabel}</div>
                        <PlaceWeatherPanel placeId={place.id} dayId={a.dayId} start={a.time} until={a.until ?? a.time} />
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <p className="text-sm leading-relaxed text-foreground/90">{place.summary}</p>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-background/70 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <Clock className="h-3.5 w-3.5" />
                    Best Time to Visit
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {place.bestTimeToVisit}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-background/70 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-accent">
                    <Ticket className="h-3.5 w-3.5" />
                    Opening Hours
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    <strong className="text-foreground">{place.suggestedDuration}</strong>
                    <br />
                    {place.hours.text}
                    {place.hours.note && <><br />{place.hours.note}</>}
                  </p>
                </div>
              </div>

              <section className="rounded-xl border border-border bg-background/70 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-accent">
                  <Banknote className="h-3.5 w-3.5" />
                  Entry Fees (per adult, with child rules)
                </div>
                <ul className="mt-2 divide-y divide-border text-xs">
                  {place.fees.map((f) => (
                    <li key={f.label} className="flex items-start justify-between gap-3 py-1.5">
                      <span className="text-muted-foreground">
                        <span className="text-foreground">{f.label}</span>{f.optional ? ' (optional)' : ''}
                        {f.note && <span className="block">{f.note}</span>}
                        {f.kids && <span className="block text-sky-700 dark:text-sky-300">Children: {f.kids.note}</span>}
                      </span>
                      <span className="shrink-0 font-mono font-semibold text-foreground">
                        {f.vnd === 0 ? 'Free' : formatVnd(f.vnd)}{f.unit === 'boat of 2' ? ' / boat' : ''}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-[11px] text-muted-foreground">Checked: {place.checked}</p>
              </section>

              <section>
                <h3 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                  <BookOpen className="h-4 w-4 text-primary" />
                  Brief History &amp; Context
                </h3>
                <div className="mt-2 space-y-3 rounded-xl border border-border/80 bg-secondary/40 p-4 text-xs leading-relaxed text-foreground/85 sm:text-sm">
                  {place.history.split('\n\n').map((para) => (
                    <p key={para.slice(0, 40)}>{para}</p>
                  ))}
                </div>
              </section>

              {place.inside.length > 0 && (
                <section>
                  <h3 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                    <ListOrdered className="h-4 w-4 text-primary" />
                    Visit Order, Step by Step
                  </h3>
                  <div className="mt-3">
                    <InsideSteps steps={place.inside} accent="var(--primary)" withStory />
                  </div>
                </section>
              )}

              <section>
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                    <Sparkles className="h-4 w-4 text-accent" />
                    Icons to Spot Inside
                  </h3>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Tap to check off
                  </span>
                </div>
                <div className="mt-2.5 space-y-2">
                  {place.iconsToSpot.map((icon) => {
                    const checked = isIconSpotted(place.id, icon.title)
                    return (
                      <button
                        key={icon.title}
                        type="button"
                        onClick={() => onToggleSpottedIcon(place.id, icon.title)}
                        className={cn(
                          'flex w-full items-start gap-3 rounded-xl border p-3 text-left transition cursor-pointer',
                          checked
                            ? 'border-primary/40 bg-primary/8'
                            : 'border-border bg-background/60 hover:border-primary/35'
                        )}
                      >
                        {checked ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                        )}
                        <div>
                          <div
                            className={cn(
                              'text-xs font-semibold sm:text-sm',
                              checked ? 'text-primary line-through' : 'text-foreground'
                            )}
                          >
                            {icon.title}
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                            {icon.detail}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </section>

              <section>
                <h3 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                  <Lightbulb className="h-4 w-4 text-gold" />
                  On-the-Ground Tips
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted-foreground">
                  {place.tips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
