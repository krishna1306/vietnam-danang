import { Suspense, lazy, useMemo, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { Loader2, Utensils } from 'lucide-react'
import { CLASSIC_PLACES } from '@/data/places'
import { RESTAURANTS } from '@/data/dining'
import { CATEGORY_META } from '@/lib/icons'
import { cn } from '@/lib/utils'
import type { DayId, Place, PlaceCategory } from '@/types/trip'
import { PlaceCard } from './PlaceCard'

const TripMap = lazy(() => import('@/components/map/TripMap'))
const ALL_FOODS = Object.values(RESTAURANTS).filter((r) => !r.inHotel)

interface AllPlacesViewProps {
  focusStayToken: number
  onOpenGuide: (place: Place) => void
  onOpenDay: (dayId: DayId) => void
  spottedCount: (place: Place) => number
}

export function AllPlacesView({ focusStayToken, onOpenGuide, onOpenDay, spottedCount }: AllPlacesViewProps) {
  const [category, setCategory] = useState<'all' | PlaceCategory>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [selectedFoodId, setSelectedFoodId] = useState<string | null>(null)
  const [showFoods, setShowFoods] = useState(true)
  const mapRef = useRef<HTMLDivElement>(null)

  const places = useMemo(() => (category === 'all' ? CLASSIC_PLACES : CLASSIC_PLACES.filter((p) => p.category === category)), [category])
  const stops = useMemo(() => places.map((place) => ({ place, label: null })), [places])
  const chips = [
    { id: 'all' as const, label: 'Everything', count: CLASSIC_PLACES.length },
    ...(Object.keys(CATEGORY_META) as PlaceCategory[]).map((id) => ({ id, label: CATEGORY_META[id].label, count: CLASSIC_PLACES.filter((p) => p.category === id).length })),
  ].filter((c) => c.count > 0)

  const select = (place: Place) => {
    setSelectedId(place.id)
    mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Overall</span>
        <h2 className="mt-1 font-display text-3xl font-semibold text-foreground sm:text-4xl">Every place, every day</h2>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">Each card shows which day you are going. Tap a day badge to jump to that day&apos;s plan.</p>
      </div>

      <div ref={mapRef} className="h-[28rem] scroll-mt-24 sm:h-[34rem]">
        <Suspense fallback={<div className="flex h-full items-center justify-center rounded-[1.75rem] border border-border bg-card"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>}>
          <TripMap stops={stops} connect={false} showStay selectedId={selectedId} focusStayToken={focusStayToken} onSelect={(p) => { setSelectedFoodId(null); setSelectedId(p.id) }} foods={showFoods ? ALL_FOODS : undefined} selectedFoodId={selectedFoodId} onSelectFood={(id) => { setSelectedId(null); setSelectedFoodId(id) }} />
        </Suspense>
      </div>

      <LayoutGroup>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setShowFoods((v) => !v)} aria-pressed={showFoods} className={cn('inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ring-1 transition cursor-pointer', showFoods ? 'bg-[#B4410F] text-white ring-[#B4410F]' : 'bg-card text-muted-foreground ring-border')}><Utensils className="h-3.5 w-3.5" />Restaurants on map ({ALL_FOODS.length})</button>
          {chips.map((chip) => (
            <button key={chip.id} type="button" onClick={() => setCategory(chip.id)} className={cn('relative rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer', category === chip.id ? 'text-primary-foreground' : 'bg-card text-muted-foreground ring-1 ring-border hover:text-foreground')}>
              {category === chip.id && <motion.span layoutId="chip-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
              <span className="relative z-10">{chip.label} <span className="font-mono opacity-70">{chip.count}</span></span>
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {places.map((place) => (
              <PlaceCard key={place.id} place={place} selected={place.id === selectedId} spotted={spottedCount(place)} onSelect={() => select(place)} onOpenGuide={() => onOpenGuide(place)} onOpenDay={onOpenDay} />
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </div>
  )
}
