import { CLASSIC_PLACES } from '@/data/places'
import { DINING_SLOTS, RESTAURANTS } from '@/data/dining'
import { FLIGHTS } from '@/data/flights'
import { TRIP_DAYS } from '@/data/itinerary'
import type { DayId, DayMeta, Place, PlaceAppearance, ScheduleItem } from '@/types/trip'

export const getPlace = (id: string): Place => {
  const place = CLASSIC_PLACES.find((p) => p.id === id)
  if (!place) throw new Error(`Unknown place id: ${id}`)
  return place
}

export const getDining = (id: string) => {
  const slot = DINING_SLOTS.find((s) => s.id === id)
  if (!slot) throw new Error(`Unknown dining id: ${id}`)
  return slot
}

export const getRestaurant = (id: string) => {
  const restaurant = RESTAURANTS[id]
  if (!restaurant) throw new Error(`Unknown restaurant id: ${id}`)
  return restaurant
}

export function getDayRestaurants(day: DayMeta) {
  const ids = new Set<string>()
  for (const item of day.schedule) {
    if (item.kind === 'meal') getDining(item.diningId).options.forEach((o) => ids.add(o))
    if (item.kind === 'place') getPlace(item.placeId).inside.forEach((s) => s.diningId && getDining(s.diningId).options.forEach((o) => ids.add(o)))
  }
  return [...ids].map(getRestaurant)
}

export const getFlight = (id: string) => {
  const flight = FLIGHTS.find((f) => f.id === id)
  if (!flight) throw new Error(`Unknown flight id: ${id}`)
  return flight
}

export const getDay = (id: DayId): DayMeta => {
  const day = TRIP_DAYS.find((d) => d.id === id)
  if (!day) throw new Error(`Unknown day id: ${id}`)
  return day
}

export interface DayStop {
  item: ScheduleItem
  place: Place
  stopNumber: number | null
}

export function getDayStops(day: DayMeta): DayStop[] {
  let counter = 0
  const stops: DayStop[] = []
  for (const item of day.schedule) {
    if (item.kind === 'place') {
      counter += 1
      stops.push({ item, place: getPlace(item.placeId), stopNumber: counter })
    } else if (item.kind === 'flight') {
      stops.push({ item, place: getPlace(item.placeId), stopNumber: null })
    }
  }
  return stops
}

export function getPlaceAppearances(placeId: string): PlaceAppearance[] {
  const found: PlaceAppearance[] = []
  for (const day of TRIP_DAYS) {
    for (const stop of getDayStops(day)) {
      if (stop.place.id === placeId) {
        found.push({ dayId: day.id, stopNumber: stop.stopNumber, time: stop.item.time, until: stop.item.kind === 'place' ? stop.item.until : null })
      }
    }
  }
  return found
}

export const getDayMealCount = (day: DayMeta) =>
  day.schedule.reduce((count, item) => {
    if (item.kind === 'meal') return count + 1
    if (item.kind === 'place') return count + getPlace(item.placeId).inside.filter((s) => s.diningId).length
    return count
  }, 0)

export const getDaySightCount = (day: DayMeta) => getDayStops(day).length

export const getDayPlaces = (day: DayMeta): Place[] =>
  getDayStops(day)
    .filter((s) => s.stopNumber !== null)
    .map((s) => s.place)
