import { motion } from 'motion/react'
import { Banknote, BookOpen, CalendarCheck, Clock, ExternalLink, Map as MapIcon, Sparkles } from 'lucide-react'
import type { Place } from '@/types/trip'
import { getDay, getPlaceAppearances } from '@/lib/trip'
import { CATEGORY_META } from '@/lib/icons'
import { buildGoogleMapsUrl, cn } from '@/lib/utils'
import { formatVnd, getPlaceRequiredFee } from '@/lib/cash'
import { PlaceWeatherOverlay } from '@/components/weather/PlaceWeather'

interface PlaceCardProps {
  place: Place
  selected: boolean
  spotted: number
  onSelect: () => void
  onOpenGuide: () => void
  onOpenDay: (dayId: ReturnType<typeof getDay>['id']) => void
}

export function PlaceCard({ place, selected, spotted, onSelect, onOpenGuide, onOpenDay }: PlaceCardProps) {
  const meta = CATEGORY_META[place.category]
  const appearances = getPlaceAppearances(place.id)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 170, damping: 20 }}
      onClick={onSelect}
      className={cn(
        'group flex flex-col overflow-hidden rounded-3xl border bg-card shadow-sm transition-shadow cursor-pointer',
        selected ? 'border-primary ring-2 ring-primary/30 shadow-xl' : 'border-border hover:shadow-xl'
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={place.image} alt={place.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        {appearances[0]?.until && <PlaceWeatherOverlay placeId={place.id} dayId={appearances[0].dayId} start={appearances[0].time} until={appearances[0].until} chipClass="right-3 top-3" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow-md" style={{ background: meta.color }}>
          <meta.icon className="h-3.5 w-3.5" />
          {meta.label}
        </span>
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <div className="font-mono text-[11px] text-white/80">{place.vietnameseName}</div>
          <h3 className="font-display text-lg font-semibold leading-snug">{place.name}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap gap-1.5" onClick={(e) => e.stopPropagation()}>
          {appearances.length === 0 && (
            <span className="rounded-full border border-dashed border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground">Optional add-on · not scheduled</span>
          )}
          {appearances.map((a) => {
            const day = getDay(a.dayId)
            return (
              <button key={a.dayId} type="button" onClick={() => onOpenDay(a.dayId)} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-bold text-white shadow-sm transition hover:scale-105 cursor-pointer" style={{ background: `linear-gradient(90deg, ${day.gradient[0]}, ${day.gradient[1]})` }}>
                <CalendarCheck className="h-3 w-3" />
                {day.shortLabel} · {day.dayNumber} Dec · {a.time}
                {a.stopNumber && ` · stop ${a.stopNumber}`}
              </button>
            )
          })}
        </div>
        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{place.tagline}</p>
        <div className="mt-2.5 space-y-1 text-[11px] text-muted-foreground">
          <div className="flex items-start gap-1.5"><Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" /><span className="line-clamp-2">{place.hours.text.split('. ')[0]}</span></div>
          <div className="flex items-center gap-1.5"><Banknote className="h-3.5 w-3.5 shrink-0 text-accent" />{getPlaceRequiredFee(place) === 0 ? 'Free' : `About ${formatVnd(getPlaceRequiredFee(place))} per adult`}</div>
        </div>
        <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          {spotted}/{place.iconsToSpot.length} icons spotted
        </div>
        <div className="mt-auto flex items-center gap-2 pt-4" onClick={(e) => e.stopPropagation()}>
          <button type="button" onClick={onOpenGuide} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90 cursor-pointer">
            <BookOpen className="h-3.5 w-3.5" />
            History and icons
          </button>
          <button type="button" onClick={onSelect} aria-label={`Show ${place.name} on map`} className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:bg-secondary hover:text-foreground cursor-pointer">
            <MapIcon className="h-3.5 w-3.5" />
          </button>
          <a href={buildGoogleMapsUrl(place.name, place.coords)} target="_blank" rel="noopener noreferrer" aria-label={`Open ${place.name} in Google Maps`} className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:bg-secondary hover:text-foreground">
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}
