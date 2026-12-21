import { renderToStaticMarkup } from 'react-dom/server'
import { Baby, CableCar, Camera, Coffee, DoorOpen, Landmark, Utensils, type LucideIcon } from 'lucide-react'
import type { ParkKind } from '@/types/trip'

export const KIND_META: Record<ParkKind, { label: string; color: string; icon: LucideIcon }> = {
  gate: { label: 'Entrance and parking', color: '#475569', icon: DoorOpen },
  station: { label: 'Cable car and train stations', color: '#2B7FD6', icon: CableCar },
  sight: { label: 'Sights and photo spots', color: '#D96B27', icon: Camera },
  food: { label: 'Food', color: '#B4410F', icon: Utensils },
  service: { label: 'Rest and services', color: '#0F766E', icon: Coffee },
  spiritual: { label: 'Temples and viewpoints', color: '#7C3AED', icon: Landmark },
  family: { label: 'Family and rain-proof', color: '#DB2777', icon: Baby },
}

export function createParkPin(kind: ParkKind, name: string, small = false) {
  const meta = KIND_META[kind]
  const Icon = meta.icon
  const el = document.createElement('button')
  el.type = 'button'
  el.className = `park-pin${small ? ' park-pin--small' : ''}`
  el.setAttribute('aria-label', name)
  el.style.setProperty('--pin', meta.color)
  const body = document.createElement('span')
  body.className = 'park-pin__body'
  body.innerHTML = renderToStaticMarkup(<Icon size={small ? 13 : 16} color="#fff" strokeWidth={2.4} />)
  const tag = document.createElement('span')
  tag.className = 'park-pin__name'
  tag.textContent = name
  el.append(body, tag)
  return el
}

export function createStepPin(n: number, skipped: boolean) {
  const el = document.createElement('span')
  el.className = `park-step${skipped ? ' park-step--skip' : ''}`
  el.textContent = String(n)
  return el
}
