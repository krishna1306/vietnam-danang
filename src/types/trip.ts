export type DayId = 'arrival' | 'day1' | 'day2' | 'day3' | 'departure'

export type PlaceCategory =
  | 'heritage'
  | 'nature'
  | 'landmark'
  | 'coastal'
  | 'transit'

export interface FlightLeg {
  id: string
  direction: 'outbound' | 'return'
  airline: string
  flightNumber: string
  dateLabel: string
  isoDate: string
  fromCode: string
  fromCity: string
  fromTime: string
  fromTz: string
  toCode: string
  toCity: string
  toTime: string
  toTz: string
  duration: string
  notes: string
}

export interface StayInfo {
  isConfirmed: boolean
  name: string
  area: string
  coords: [number, number]
  checkIn: string
  checkOut: string
  highlights: string[]
  notes: string
}

export interface IconToSpot {
  title: string
  detail: string
}

export interface KidsRule {
  rule: 'free' | 'same' | 'seat' | 'height'
  vnd?: number
  note: string
}

export interface FeeLine {
  label: string
  vnd: number
  unit?: 'person' | 'boat of 2'
  optional?: boolean
  note?: string
  kids?: KidsRule
}

export interface OpeningHours {
  text: string
  open: string
  close: string
  note?: string
}

export interface InsideStop {
  name: string
  time: string
  duration: string
  fee: string
  hours: string
  detail: string
  story: string
  diningId?: string
}

export type ParkLevel = 'base' | 'mid' | 'summit'
export type ParkKind = 'gate' | 'station' | 'sight' | 'food' | 'service' | 'spiritual' | 'family'
export type Effort = 'easy' | 'moderate' | 'hard'

export interface ParkPoint {
  id: string
  name: string
  kind: ParkKind
  level: ParkLevel
  coords: [number, number]
  approx?: boolean
  blurb: string
  time?: string
  fee?: string
  effort?: Effort
  effortNote?: string
  rainy?: 'covered' | 'indoor' | 'exposed'
  tips?: string[]
}

export interface ParkLine {
  id: string
  name: string
  from: string
  to: string
  color: string
  minutes: string
  note: string
  recommended?: boolean
  coords: Array<[number, number]>
}

export interface ParkStep {
  n: number
  title: string
  pointId: string
  ride?: { lineId: string; reverse?: boolean }
  clock: string
  duration: string
  why: string
  family: string
  skip?: boolean
}

export interface ParkArrivalStep {
  title: string
  detail: string
  pointId?: string
}

export interface ParkGuide {
  title: string
  intro: string
  officialMap: { label: string; url: string }
  checked: string
  sources: string[]
  recommendedLineId: string
  alerts: string[]
  arrival: ParkArrivalStep[]
  lines: ParkLine[]
  points: ParkPoint[]
  steps: ParkStep[]
  alternatives: Array<{ title: string; detail: string }>
  forFamily: string[]
}

export interface PlaceBase {
  id: string
  name: string
  vietnameseName: string
  category: PlaceCategory
  coords: [number, number] // [lng, lat]
  area: string
  image: string
  imageCredit: string
  tagline: string
  summary: string
  history: string
  bestTimeToVisit: string
  suggestedDuration: string
  iconsToSpot: IconToSpot[]
  tips: string[]
}

export interface Place extends PlaceBase {
  hours: OpeningHours
  fees: FeeLine[]
  inside: InsideStop[]
  checked: string
  deepDive?: ParkGuide
}

export type PlaceDetails = Pick<Place, 'hours' | 'fees' | 'checked'> &
  Partial<Pick<Place, 'inside' | 'deepDive' | 'history' | 'bestTimeToVisit' | 'suggestedDuration' | 'tips' | 'iconsToSpot' | 'summary' | 'tagline'>>

export interface Restaurant {
  id: string
  name: string
  cuisine: string
  address: string
  coords: [number, number]
  approxPin?: boolean
  inHotel?: boolean
  hours: string
  note: string
}

export type DiningStatus = 'chosen' | 'planned' | 'options' | 'open'

export interface DiningSlot {
  id: string
  dayId: DayId
  meal: 'Lunch' | 'Dinner'
  status: DiningStatus
  area: string
  timeWindow: string
  notes: string
  options: string[]
}

export type ScheduleItem =
  | { kind: 'flight'; time: string; flightId: string; mode: 'arrive' | 'depart'; placeId: string }
  | { kind: 'transfer'; time: string; title: string; detail: string; at?: string }
  | { kind: 'stay'; time: string; title: string; detail: string; at?: string }
  | { kind: 'place'; time: string; until: string; placeId: string; note: string }
  | { kind: 'free'; time: string; title: string; detail: string; at?: string }
  | { kind: 'meal'; time: string; diningId: string }

export interface DayMeta {
  id: DayId
  shortLabel: string
  weekday: string
  month: string
  dayNumber: string
  dateLabel: string
  title: string
  tagline: string
  coverPlaceId: string
  gradient: [string, string]
  schedule: ScheduleItem[]
}

export interface PlaceAppearance {
  dayId: DayId
  stopNumber: number | null
  time: string
  until: string | null
}

export type TripView = 'journey' | 'all' | DayId | 'packing'
