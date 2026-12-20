import {
  Building2,
  Church,
  Landmark,
  Mountain,
  Plane,
  TreePalm,
  Waves,
  type LucideIcon,
} from 'lucide-react'
import type { PlaceCategory } from '@/types/trip'

export const CATEGORY_META: Record<
  PlaceCategory,
  { label: string; icon: LucideIcon; color: string }
> = {
  heritage: { label: 'Heritage', icon: Landmark, color: '#D96B27' },
  landmark: { label: 'Iconic Landmark', icon: Building2, color: '#C78A1A' },
  nature: { label: 'Nature and Views', icon: Mountain, color: '#0D5C63' },
  coastal: { label: 'Coastline', icon: Waves, color: '#157A8C' },
  transit: { label: 'Arrival and Departure', icon: Plane, color: '#5B6770' },
}

export const PLACE_ICON_OVERRIDES: Record<string, LucideIcon> = {
  'han-market-cathedral': Church,
  'my-khe-beach': TreePalm,
}

export const SCOOT_YELLOW = '#FFD90F'
