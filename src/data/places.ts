import { BASE_PLACES } from './placesBase'
import { BANA_DETAILS } from './details/banaHills'
import { CITY_DETAILS } from './details/city'
import { DAY_ONE_DETAILS } from './details/dayOne'
import { HOI_AN_DETAILS } from './details/hoiAn'
import type { Place, PlaceDetails } from '@/types/trip'

const DETAILS: Record<string, PlaceDetails> = {
  ...DAY_ONE_DETAILS,
  ...CITY_DETAILS,
  'bana-hills': BANA_DETAILS,
  'hoi-an': HOI_AN_DETAILS,
}

export const CLASSIC_PLACES: Place[] = BASE_PLACES.map((base) => {
  const details = DETAILS[base.id]
  if (!details) throw new Error(`Missing details for place: ${base.id}`)
  const { inside = [], ...rest } = details
  return { ...base, ...rest, inside }
})
