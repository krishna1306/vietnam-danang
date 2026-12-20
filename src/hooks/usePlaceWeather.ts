import { useMemo } from 'react'
import { useWeather } from '@/context/WeatherContext'
import { toMinutes } from '@/lib/hours'
import { DAY_DATE, summarize, type WindowSummary } from '@/lib/weather'
import type { DayId } from '@/types/trip'

export function usePlaceWeather(placeId: string, dayId: DayId | null, start: string, until: string) {
  const { status, data } = useWeather()
  const summary = useMemo<WindowSummary | null>(() => {
    if (!data || !dayId) return null
    const points = data[placeId]?.[DAY_DATE[dayId]]
    return points ? summarize(points, toMinutes(start), toMinutes(until)) : null
  }, [data, placeId, dayId, start, until])
  return { status, summary }
}
