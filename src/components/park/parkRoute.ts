import type { Feature, FeatureCollection, LineString } from 'geojson'
import type { ParkGuide } from '@/types/trip'

type Coord = [number, number]

// Builds the suggested path as walking and cable-car segments, following the real cable line geometry for rides.
export function buildRoute(guide: ParkGuide): FeatureCollection<LineString> {
  const point = (id: string) => guide.points.find((p) => p.id === id)?.coords
  const features: Feature<LineString>[] = []
  let cursor: Coord | undefined = point('parking')
  const push = (mode: 'walk' | 'ride', coords: Coord[]) => {
    if (coords.length < 2) return
    features.push({ type: 'Feature', properties: { mode }, geometry: { type: 'LineString', coordinates: coords } })
    cursor = coords[coords.length - 1]
  }
  const walkTo = (to: Coord | undefined) => {
    if (cursor && to) push('walk', [cursor, to])
  }

  walkTo(point('entrance'))
  walkTo(point('hoian1'))
  for (const step of guide.steps) {
    if (step.skip) continue
    if (step.ride) {
      const line = guide.lines.find((l) => l.id === step.ride?.lineId)
      if (!line) continue
      const coords = step.ride.reverse ? [...line.coords].reverse() : line.coords
      walkTo(coords[0])
      push('ride', coords)
    } else {
      walkTo(point(step.pointId))
    }
  }
  return { type: 'FeatureCollection', features }
}

export const LEVEL_VIEW: Record<'base' | 'mid' | 'summit' | 'all', { label: string; hint: string }> = {
  base: { label: 'Arrival', hint: 'Car park, gate and base stations' },
  mid: { label: 'Golden Bridge level', hint: 'Bridge, gardens, pagoda' },
  summit: { label: 'Summit', hint: 'French Village, Fantasy Park, lunch' },
  all: { label: 'Whole park', hint: 'Both levels and the cable cars' },
}
