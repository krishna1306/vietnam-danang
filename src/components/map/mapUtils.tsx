import { renderToStaticMarkup } from 'react-dom/server'
import { BedDouble, Utensils, type LucideIcon } from 'lucide-react'
import { CATEGORY_META, PLACE_ICON_OVERRIDES } from '@/lib/icons'
import type { Place } from '@/types/trip'

type Coord = [number, number]

export function arcBetween(a: Coord, b: Coord, steps = 28): Coord[] {
  const [x1, y1] = a
  const [x2, y2] = b
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const dx = x2 - x1
  const dy = y2 - y1
  const cx = mx - dy * 0.22
  const cy = my + dx * 0.22
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    const u = 1 - t
    return [u * u * x1 + 2 * u * t * cx + t * t * x2, u * u * y1 + 2 * u * t * cy + t * t * y2] as Coord
  })
}

export function routeThrough(points: Coord[]): Coord[] {
  const line: Coord[] = []
  for (let i = 0; i < points.length - 1; i++) {
    const seg = arcBetween(points[i], points[i + 1])
    line.push(...(i === 0 ? seg : seg.slice(1)))
  }
  return line
}

function iconMarkup(Icon: LucideIcon) {
  return renderToStaticMarkup(<Icon size={17} color="#fff" strokeWidth={2.4} />)
}

function buildPin(color: string, iconHtml: string, name: string, label: string | null) {
  const el = document.createElement('button')
  el.type = 'button'
  el.className = 'trip-pin'
  el.setAttribute('aria-label', name)
  el.style.setProperty('--pin', color)

  const pulse = document.createElement('span')
  pulse.className = 'trip-pin__pulse'
  const body = document.createElement('span')
  body.className = 'trip-pin__body'
  body.innerHTML = iconHtml
  const tag = document.createElement('span')
  tag.className = 'trip-pin__name'
  tag.textContent = name
  el.append(pulse, body, tag)

  if (label) {
    const num = document.createElement('span')
    num.className = 'trip-pin__num'
    num.textContent = label
    el.append(num)
  }
  return el
}

export function createPlacePin(place: Place, label: string | null) {
  const meta = CATEGORY_META[place.category]
  const Icon = PLACE_ICON_OVERRIDES[place.id] ?? meta.icon
  return buildPin(meta.color, iconMarkup(Icon), place.name, label)
}

export function createStayPin(name: string) {
  return buildPin('#111827', iconMarkup(BedDouble), name, null)
}

export function createFoodPin(name: string) {
  const el = buildPin('#B4410F', renderToStaticMarkup(<Utensils size={14} color="#fff" strokeWidth={2.4} />), name, null)
  el.classList.add('trip-pin--food')
  return el
}
