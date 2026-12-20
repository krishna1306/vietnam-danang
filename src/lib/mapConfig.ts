import type { PlaceCategory } from '@/types/trip'

export const OPENFREEMAP_STYLE = 'https://tiles.openfreemap.org/styles/liberty'

export const AWS_TERRAIN_TILES = [
  'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
]

export const ESRI_SATELLITE_TILES = [
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
]

export const CATEGORY_MARKER_COLORS: Record<PlaceCategory, string> = {
  heritage: '#D96B27',
  landmark: '#C78A1A',
  nature: '#0D5C63',
  coastal: '#157A8C',
  transit: '#5B6770',
}

export const CATEGORY_SHORT_TAGS: Record<PlaceCategory, string> = {
  heritage: 'Heritage',
  landmark: 'Icon',
  nature: 'Peak / Nature',
  coastal: 'Beach',
  transit: 'Airport',
}
