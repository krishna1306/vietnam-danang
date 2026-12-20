import type { DayMeta, FeeLine, Place } from '@/types/trip'
import { getDayStops } from './trip'

export type ChildHeight = 'under1m' | '1to1.4m'

export interface Party {
  adults: number
  children: number
  childHeight: ChildHeight
}

export const formatVnd = (value: number) => `${new Intl.NumberFormat('en-US').format(value)} VND`

export const partyLabel = (p: Party) => {
  const a = `${p.adults} ${p.adults === 1 ? 'adult' : 'adults'}`
  return p.children > 0 ? `${a} and ${p.children} ${p.children === 1 ? 'child' : 'children'}` : a
}

const perAdult = (fee: FeeLine) => (fee.unit === 'boat of 2' ? fee.vnd / 2 : fee.vnd)

export function getPlaceRequiredFee(place: Place) {
  return place.fees.filter((f) => !f.optional).reduce((sum, f) => sum + perAdult(f), 0)
}

function childPrice(fee: FeeLine, party: Party) {
  const rule = fee.kids
  if (!rule || rule.rule === 'same' || rule.rule === 'seat') return fee.vnd
  if (rule.rule === 'free') return 0
  return party.childHeight === 'under1m' ? 0 : (rule.vnd ?? fee.vnd)
}

export interface FeeCost {
  total: number
  detail: string
  kidsNote?: string
}

export function feeCost(fee: FeeLine, party: Party): FeeCost {
  const { adults, children } = party
  if (fee.unit === 'boat of 2') {
    const seats = adults + (fee.kids?.rule === 'free' ? 0 : children)
    const boats = Math.ceil(seats / 2)
    return { total: boats * fee.vnd, detail: `${boats} ${boats === 1 ? 'boat' : 'boats'} x ${formatVnd(fee.vnd)}`, kidsNote: children > 0 ? fee.kids?.note : undefined }
  }
  const kidEach = childPrice(fee, party)
  const total = adults * fee.vnd + children * kidEach
  const adultPart = `${adults} x ${new Intl.NumberFormat('en-US').format(fee.vnd)}`
  const kidPart = children === 0 ? '' : kidEach === 0 ? ', child free' : `, ${children} ${children === 1 ? 'child' : 'children'} x ${new Intl.NumberFormat('en-US').format(kidEach)}`
  return { total, detail: adultPart + kidPart, kidsNote: children > 0 ? fee.kids?.note : undefined }
}

export interface TripCashLine {
  place: Place
  fee: FeeLine
  cost: FeeCost
}

export interface TripCashDay {
  day: DayMeta
  lines: TripCashLine[]
  required: number
  optional: number
}

export function getTripCash(days: DayMeta[], party: Party) {
  const seen = new Set<string>()
  const result: TripCashDay[] = days.map((day) => {
    const lines: TripCashLine[] = []
    for (const stop of getDayStops(day)) {
      if (seen.has(stop.place.id)) continue
      seen.add(stop.place.id)
      for (const fee of stop.place.fees) {
        if (fee.vnd > 0) lines.push({ place: stop.place, fee, cost: feeCost(fee, party) })
      }
    }
    const sum = (optional: boolean) => lines.filter((l) => Boolean(l.fee.optional) === optional).reduce((s, l) => s + l.cost.total, 0)
    return { day, lines, required: sum(false), optional: sum(true) }
  })
  return {
    days: result,
    required: result.reduce((s, d) => s + d.required, 0),
    optional: result.reduce((s, d) => s + d.optional, 0),
  }
}
