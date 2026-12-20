import type { OpeningHours } from '@/types/trip'

const MINUTE = 60

export function toMinutes(value: string): number {
  const ampm = value.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
  if (ampm) {
    const hour = Number(ampm[1]) % 12 + (ampm[3].toUpperCase() === 'PM' ? 12 : 0)
    return hour * MINUTE + Number(ampm[2])
  }
  const [h, m] = value.split(':').map(Number)
  return h * MINUTE + m
}

export type HoursStatus = 'ok' | 'tight' | 'closed'

export interface HoursCheck {
  status: HoursStatus
  message: string
}

const TIGHT_MARGIN_MIN = 30

export function checkHours(hours: OpeningHours, start: string, end: string): HoursCheck {
  const s = toMinutes(start)
  const e = toMinutes(end)
  const open = toMinutes(hours.open)
  const close = toMinutes(hours.close)
  if (s < open) return { status: 'closed', message: `You arrive at ${start}, before opening.` }
  if (e > close) return { status: 'closed', message: `Your plan runs to ${end}, after closing.` }
  if (close - e < TIGHT_MARGIN_MIN) return { status: 'tight', message: `You finish at ${end}, close to closing time.` }
  return { status: 'ok', message: `Open for your whole visit (${start} to ${end}).` }
}
