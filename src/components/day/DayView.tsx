import { Suspense, lazy, useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, BedDouble, Car, Loader2, MapPin, Plane, Sparkles, Utensils } from 'lucide-react'
import type { DayMeta, Place } from '@/types/trip'
import { TRIP_DAYS } from '@/data/itinerary'
import { getDayMealCount, getDayRestaurants, getDaySightCount, getDayStops, getDining, getFlight, getPlace } from '@/lib/trip'
import { CATEGORY_META, PLACE_ICON_OVERRIDES } from '@/lib/icons'
import { TimelineRow } from '@/components/timeline/TimelineRow'
import { PlaceItem } from '@/components/timeline/PlaceItem'
import { FlightItem, MealItem, QuietItem } from '@/components/timeline/OtherItems'
import { DayBanner } from './DayBanner'
import { CashPanel } from './CashPanel'
import { DayWeather } from '@/components/weather/DayWeather'

const TripMap = lazy(() => import('@/components/map/TripMap'))

interface DayViewProps {
  day: DayMeta
  onOpenGuide: (place: Place) => void
  onNavigate: (id: DayMeta['id'] | 'journey') => void
}

export function DayView({ day, onOpenGuide, onNavigate }: DayViewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [selectedFoodId, setSelectedFoodId] = useState<string | null>(null)
  const stops = useMemo(
    () => {
      const seen = new Set<string>()
      return getDayStops(day)
        .filter((s) => !seen.has(s.place.id) && seen.add(s.place.id))
        .map((s) => ({ place: s.place, label: s.stopNumber ? String(s.stopNumber) : null }))
    },
    [day]
  )
  const index = TRIP_DAYS.findIndex((d) => d.id === day.id)
  const prev = TRIP_DAYS[index - 1]
  const next = TRIP_DAYS[index + 1]

  const foods = useMemo(() => getDayRestaurants(day), [day])

  useEffect(() => {
    setSelectedId(null)
    setSelectedFoodId(null)
  }, [day.id])

  const select = (placeId: string) => {
    setSelectedFoodId(null)
    setSelectedId(placeId)
  }
  const selectFood = (id: string) => {
    setSelectedId(null)
    setSelectedFoodId(id)
    document.getElementById('day-map')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
  const stopNumbers = new Map(getDayStops(day).map((s) => [s.item, s.stopNumber]))

  return (
    <div className="space-y-8">
      <DayBanner day={day} sights={getDaySightCount(day)} meals={getDayMealCount(day)} />
      <DayWeather day={day} />
      <CashPanel day={day} />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <ol className="relative">
          {day.schedule.map((item, i) => {
            const isLast = i === day.schedule.length - 1
            const color = day.gradient[0]
            if (item.kind === 'place') {
              const place = getPlace(item.placeId)
              const PlaceIcon = PLACE_ICON_OVERRIDES[place.id] ?? CATEGORY_META[place.category].icon
              return (
                <TimelineRow key={i} time={item.time} color={color} isLast={isLast} icon={<PlaceIcon className="h-5 w-5" />}>
                  <PlaceItem
                    place={place}
                    dayId={day.id}
                    stopNumber={stopNumbers.get(item) ?? 1}
                    start={item.time}
                    until={item.until}
                    accent={color}
                    note={item.note}
                    selected={selectedId === place.id}
                    onSelect={() => select(place.id)}
                    onOpenGuide={() => onOpenGuide(place)}
                  />
                </TimelineRow>
              )
            }
            if (item.kind === 'meal') {
              const slot = getDining(item.diningId)
              return (
                <TimelineRow key={i} time={item.time} color={slot.meal === 'Lunch' ? '#C78A1A' : '#D96B27'} isLast={isLast} icon={<Utensils className="h-5 w-5" />}>
                  <MealItem slot={slot} selectedFoodId={selectedFoodId} onShowFood={selectFood} />
                </TimelineRow>
              )
            }
            if (item.kind === 'flight') {
              return (
                <TimelineRow key={i} time={item.time} color="#E7B800" isLast={isLast} icon={<Plane className="h-5 w-5 text-black" />}>
                  <FlightItem flight={getFlight(item.flightId)} mode={item.mode} onSelect={() => select(item.placeId)} />
                </TimelineRow>
              )
            }
            return (
              <TimelineRow
                key={i}
                time={item.time}
                color="#5B6770"
                isLast={isLast}
                icon={item.kind === 'transfer' ? <Car className="h-5 w-5" /> : item.kind === 'free' ? <Sparkles className="h-5 w-5" /> : <BedDouble className="h-5 w-5" />}
              >
                <QuietItem title={item.title} detail={item.detail} />
              </TimelineRow>
            )
          })}
        </ol>

        <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)] lg:self-start">
          <div className="mb-2 flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            Route for {day.dateLabel}. Numbered pins are stops, orange fork pins are restaurants.
          </div>
          <div id="day-map" className="h-[26rem] lg:h-[calc(100%-1.75rem)]">
            <Suspense fallback={<div className="flex h-full items-center justify-center rounded-[1.75rem] border border-border bg-card"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>}>
              <TripMap
                stops={stops}
                connect
                showStay
                selectedId={selectedId}
                focusStayToken={0}
                onSelect={(p) => select(p.id)}
                foods={foods}
                selectedFoodId={selectedFoodId}
                onSelectFood={selectFood}
              />
            </Suspense>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border pt-6">
        <motion.button whileHover={{ x: -4 }} type="button" onClick={() => onNavigate(prev ? prev.id : 'journey')} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground shadow-sm cursor-pointer">
          <ArrowLeft className="h-4 w-4" />
          {prev ? `${prev.shortLabel} · ${prev.dayNumber} Dec` : 'All days'}
        </motion.button>
        {next && (
          <motion.button whileHover={{ x: 4 }} type="button" onClick={() => onNavigate(next.id)} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md cursor-pointer">
            {next.shortLabel} · {next.dayNumber} Dec
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        )}
      </div>
    </div>
  )
}
