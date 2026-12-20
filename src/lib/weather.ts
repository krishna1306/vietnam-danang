import type { DayId, DayMeta } from '@/types/trip'
import { CLASSIC_PLACES } from '@/data/places'
import { STAY_INFO } from '@/data/stay'
import { toMinutes } from './hours'

export const DAY_DATE: Record<DayId, string> = {
  arrival: '2026-12-22',
  day1: '2026-12-23',
  day2: '2026-12-24',
  day3: '2026-12-25',
  departure: '2026-12-26',
}

export const STAY_KEY = 'stay'
const API = 'https://api.open-meteo.com/v1/forecast'
const HOURLY = 'temperature_2m,precipitation_probability,precipitation,weather_code,cloud_cover,uv_index'

export interface HourPoint {
  hour: number
  temp: number
  pop: number
  mm: number
  code: number
  cloud: number
  uv: number
}

export type WeatherData = Record<string, Record<string, HourPoint[]>>

const locations = [
  { key: STAY_KEY, coords: STAY_INFO.coords },
  ...CLASSIC_PLACES.map((p) => ({ key: p.id, coords: p.coords })),
]

interface ApiLocation {
  hourly: {
    time: string[]
    temperature_2m: number[]
    precipitation_probability: Array<number | null>
    precipitation: number[]
    weather_code: number[]
    cloud_cover: number[]
    uv_index: number[]
  }
}

export async function fetchWeather(signal?: AbortSignal): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: locations.map((l) => l.coords[1]).join(','),
    longitude: locations.map((l) => l.coords[0]).join(','),
    hourly: HOURLY,
    timezone: 'Asia/Ho_Chi_Minh',
    start_date: DAY_DATE.arrival,
    end_date: DAY_DATE.departure,
  })
  const res = await fetch(`${API}?${params}`, { signal })
  if (!res.ok) throw new Error(`Open-Meteo responded ${res.status}`)
  const json = (await res.json()) as ApiLocation[] | ApiLocation
  const list = Array.isArray(json) ? json : [json]
  const data: WeatherData = {}
  list.forEach((loc, i) => {
    const byDate: Record<string, HourPoint[]> = {}
    loc.hourly.time.forEach((t, idx) => {
      const [date, clock] = t.split('T')
      ;(byDate[date] ??= []).push({
        hour: Number(clock.slice(0, 2)),
        temp: loc.hourly.temperature_2m[idx],
        pop: loc.hourly.precipitation_probability[idx] ?? 0,
        mm: loc.hourly.precipitation[idx] ?? 0,
        code: loc.hourly.weather_code[idx],
        cloud: loc.hourly.cloud_cover[idx],
        uv: loc.hourly.uv_index[idx] ?? 0,
      })
    })
    data[locations[i].key] = byDate
  })
  return data
}

export type RainRisk = 'low' | 'possible' | 'likely'
export type SkyKind = 'clear' | 'partly' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'storm'

export interface WindowSummary {
  risk: RainRisk
  kind: SkyKind
  intensity: number
  night: boolean
  maxPop: number
  popHour: number
  totalMm: number
  maxMmHour: number
  tempAvg: number
  uvMax: number
  uvHour: number
}

const RAIN_CODES = [61, 63, 65, 66, 67, 80, 81, 82]
const DRIZZLE_CODES = [51, 53, 55, 56, 57]
const SUNSET_MIN = 17 * 60 + 25
const SUNRISE_MIN = 6 * 60

export function summarize(points: HourPoint[], startMin: number, endMin: number): WindowSummary | null {
  const covered = points.filter((p) => p.hour * 60 < endMin && (p.hour + 1) * 60 > startMin)
  if (covered.length === 0) return null
  const top = (pick: (p: HourPoint) => number) => covered.reduce((a, b) => (pick(b) > pick(a) ? b : a))
  const peakPop = top((p) => p.pop)
  const peakMm = top((p) => p.mm)
  const peakUv = top((p) => p.uv)
  const cloud = covered.reduce((s, p) => s + p.cloud, 0) / covered.length
  const codes = covered.map((p) => p.code)
  const maxPop = peakPop.pop
  const maxMm = peakMm.mm
  const mid = (startMin + endMin) / 2
  const risk: RainRisk = maxPop >= 60 || maxMm >= 2 ? 'likely' : maxPop >= 30 || maxMm >= 0.3 ? 'possible' : 'low'

  let kind: SkyKind = cloud >= 75 ? 'cloudy' : cloud >= 35 ? 'partly' : 'clear'
  if (codes.some((c) => c === 45 || c === 48)) kind = 'fog'
  if (codes.some((c) => DRIZZLE_CODES.includes(c)) || maxPop >= 30 || maxMm >= 0.2) kind = 'drizzle'
  if (codes.some((c) => RAIN_CODES.includes(c)) || maxMm >= 1 || maxPop >= 60) kind = 'rain'
  if (codes.some((c) => c >= 95)) kind = 'storm'

  const intensity = kind === 'rain' || kind === 'storm' || kind === 'drizzle' ? Math.min(1, Math.max(maxPop / 100, maxMm / 4)) : 0
  return {
    risk,
    kind,
    intensity,
    night: mid >= SUNSET_MIN || mid < SUNRISE_MIN,
    maxPop,
    popHour: peakPop.hour,
    totalMm: covered.reduce((s, p) => s + p.mm, 0),
    maxMmHour: peakMm.hour,
    tempAvg: covered.reduce((s, p) => s + p.temp, 0) / covered.length,
    uvMax: peakUv.uv,
    uvHour: peakUv.hour,
  }
}

export function uvLevel(uv: number) {
  if (uv < 3) return { label: 'Low', color: '#3fae5a', advice: 'No protection needed.' }
  if (uv < 6) return { label: 'Moderate', color: '#e0b100', advice: 'Sunscreen and a hat help.' }
  if (uv < 8) return { label: 'High', color: '#f08a24', advice: 'Sunscreen, hat and shade at midday.' }
  if (uv < 11) return { label: 'Very high', color: '#e0402f', advice: 'Cover up and reapply sunscreen often.' }
  return { label: 'Extreme', color: '#8a3ac9', advice: 'Avoid direct sun at midday.' }
}

export function formatHour(hour: number) {
  const h = hour % 12 === 0 ? 12 : hour % 12
  return `${h} ${hour < 12 ? 'AM' : 'PM'}`
}

export function locationAt(day: DayMeta, minute: number): string {
  let current = STAY_KEY
  for (const item of day.schedule) {
    if (toMinutes(item.time) > minute) break
    if (item.kind === 'place') current = item.placeId
    else if (item.kind === 'flight') current = item.placeId
    else if ('at' in item && item.at) current = item.at
  }
  return current
}

export interface PlaceWindow {
  placeId: string
  start: string
  until: string
  summary: WindowSummary
}

export function dayPlaceWindows(day: DayMeta, data: WeatherData): PlaceWindow[] {
  const date = DAY_DATE[day.id]
  const result: PlaceWindow[] = []
  for (const item of day.schedule) {
    if (item.kind !== 'place') continue
    const points = data[item.placeId]?.[date]
    const summary = points && summarize(points, toMinutes(item.time), toMinutes(item.until))
    if (summary) result.push({ placeId: item.placeId, start: item.time, until: item.until, summary })
  }
  return result
}
