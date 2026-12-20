import { TRIP_DAYS } from '@/data/itinerary'
import type { Signals } from '@/data/packing/plan'
import { DAY_DATE, STAY_KEY, dayPlaceWindows, type WeatherData } from './weather'

export interface DaySnapshot {
  id: string
  label: string
  tMin: number | null
  tMax: number | null
  maxPop: number
  worstPlace: string | null
  uvMax: number
  rain: 'low' | 'possible' | 'likely'
}

const hoursOfDay = (data: WeatherData, key: string, date: string) => data[key]?.[date]?.filter((p) => p.hour >= 7 && p.hour <= 20) ?? []

export function daySnapshots(data: WeatherData): DaySnapshot[] {
  return TRIP_DAYS.map((day) => {
    const date = DAY_DATE[day.id]
    const windows = dayPlaceWindows(day, data)
    const coast = hoursOfDay(data, STAY_KEY, date)
    const worst = windows.reduce<(typeof windows)[number] | null>((a, b) => (!a || b.summary.maxPop > a.summary.maxPop ? b : a), null)
    const rank = { low: 0, possible: 1, likely: 2 } as const
    const rain = windows.reduce<DaySnapshot['rain']>((r, w) => (rank[w.summary.risk] > rank[r] ? w.summary.risk : r), 'low')
    return {
      id: day.id,
      label: day.shortLabel,
      tMin: coast.length ? Math.round(Math.min(...coast.map((p) => p.temp))) : null,
      tMax: coast.length ? Math.round(Math.max(...coast.map((p) => p.temp))) : null,
      maxPop: worst?.summary.maxPop ?? Math.max(0, ...coast.map((p) => p.pop)),
      worstPlace: worst?.placeId ?? null,
      uvMax: Math.max(0, ...coast.map((p) => p.uv)),
      rain,
    }
  })
}

export function tripSignals(data: WeatherData | null): Signals | null {
  if (!data) return null
  const snaps = daySnapshots(data)
  const bana = data['bana-hills']?.[DAY_DATE.day2]?.filter((p) => p.hour >= 9 && p.hour <= 17) ?? []
  return {
    rain: snaps.some((s) => s.rain !== 'low'),
    cool: bana.length > 0 ? Math.min(...bana.map((p) => p.temp)) < 20 : true,
    uv: snaps.some((s) => s.uvMax >= 6),
    heat: snaps.some((s) => (s.tMax ?? 0) >= 25),
  }
}
