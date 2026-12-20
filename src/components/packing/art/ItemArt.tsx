import { useId } from 'react'
import { CAMERA_ART } from './artCamera'
import { CARE_ART } from './artCare'
import { CLOTHES_ART } from './artClothes'
import { GEAR_ART } from './artGear'
import { TECH_ART } from './artTech'
import type { ArtDef, ArtRegistry, Paint } from './types'
export { artKindFor } from './artRules'

export const ART: ArtRegistry = { ...CLOTHES_ART, ...GEAR_ART, ...TECH_ART, ...CAMERA_ART, ...CARE_ART }

interface ItemArtProps {
  kind: string
  size?: number
  className?: string
  dim?: boolean
}

export function ItemArt({ kind, size = 64, className, dim }: ItemArtProps) {
  const uid = useId().replace(/:/g, '')
  const def: ArtDef = ART[kind] ?? ART.box
  const paint: Paint = { m: `url(#${uid}m)`, d: `url(#${uid}d)`, l: 'rgba(255,255,255,.9)', k: 'rgba(15,20,30,.55)', a: def.accent ?? def.c[0], w: '#ffffff' }
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} style={{ opacity: dim ? 0.55 : 1, filter: 'drop-shadow(0 4px 5px rgba(10,20,40,.28))' }} aria-hidden>
      <defs>
        <linearGradient id={`${uid}m`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor={def.c[0]} />
          <stop offset="1" stopColor={def.c[1]} />
        </linearGradient>
        <linearGradient id={`${uid}d`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={def.c[1]} />
          <stop offset="1" stopColor={def.c[1]} stopOpacity=".7" />
        </linearGradient>
      </defs>
      {def.draw(paint)}
    </svg>
  )
}
