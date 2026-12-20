import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { TRIP_DAYS } from '@/data/itinerary'
import { getTripCash, type ChildHeight, type Party } from '@/lib/cash'

export const BUFFER_ITEMS = [
  { id: 'souvenirs', label: 'Souvenirs and shopping', hint: 'Hàn Market, Hội An lanterns, coffee beans', amount: 500000 },
  { id: 'street', label: 'Street food, coffee and snacks', hint: 'Night market snacks, sugarcane juice, egg coffee', amount: 300000 },
  { id: 'tips', label: 'Tips and small change', hint: 'Drivers, guides, boat rowers, restrooms', amount: 200000 },
  { id: 'rides', label: 'Rides paid in cash', hint: 'Taxis or Grab when the app payment fails', amount: 300000 },
  { id: 'surprise', label: 'Unexpected costs', hint: 'Extra rides, a rain poncho, a missed ticket', amount: 300000 },
]

const KEY = 'danang-trip-cash-v2'
const OLD_KEY = 'danang-trip-cash-v1'
const STEP = 100000
const CHILD_BACKUP_SHARE = 0.5

interface Settings extends Party {
  includeOptional: boolean
  buffer: Record<string, number>
}

const defaults: Settings = {
  adults: 2,
  children: 1,
  childHeight: '1to1.4m',
  includeOptional: false,
  buffer: Object.fromEntries(BUFFER_ITEMS.map((b) => [b.id, b.amount])),
}

function load(): Settings {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const saved = JSON.parse(raw) as Partial<Settings>
      return { ...defaults, ...saved, buffer: { ...defaults.buffer, ...saved.buffer } }
    }
    const old = localStorage.getItem(OLD_KEY)
    if (old) {
      const saved = JSON.parse(old) as { travellers?: number; includeOptional?: boolean; buffer?: Record<string, number> }
      return { ...defaults, adults: saved.travellers ?? defaults.adults, includeOptional: saved.includeOptional ?? false, buffer: { ...defaults.buffer, ...saved.buffer } }
    }
  } catch {
    // storage unavailable: use defaults
  }
  return defaults
}

interface CashState {
  open: boolean
  setOpen: (open: boolean) => void
  settings: Settings
  party: Party
  setAdults: (n: number) => void
  setChildren: (n: number) => void
  setChildHeight: (h: ChildHeight) => void
  setIncludeOptional: (value: boolean) => void
  adjustBuffer: (id: string, direction: 1 | -1) => void
  trip: ReturnType<typeof getTripCash>
  bufferTotal: number
  grandTotal: number
  dayTotals: Array<{ id: string; label: string; required: number; optional: number }>
}

const CashContext = createContext<CashState | null>(null)
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

export function CashProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [settings, setSettings] = useState<Settings>(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings))
    } catch {
      // ignore
    }
  }, [settings])

  const setAdults = useCallback((n: number) => setSettings((s) => ({ ...s, adults: clamp(n, 1, 6) })), [])
  const setChildren = useCallback((n: number) => setSettings((s) => ({ ...s, children: clamp(n, 0, 4) })), [])
  const setChildHeight = useCallback((h: ChildHeight) => setSettings((s) => ({ ...s, childHeight: h })), [])
  const setIncludeOptional = useCallback((value: boolean) => setSettings((s) => ({ ...s, includeOptional: value })), [])
  const adjustBuffer = useCallback(
    (id: string, direction: 1 | -1) => setSettings((s) => ({ ...s, buffer: { ...s.buffer, [id]: Math.max(0, (s.buffer[id] ?? 0) + direction * STEP) } })),
    []
  )

  const value = useMemo<CashState>(() => {
    const party: Party = { adults: settings.adults, children: settings.children, childHeight: settings.childHeight }
    const trip = getTripCash(TRIP_DAYS, party)
    const bufferPeople = settings.adults + settings.children * CHILD_BACKUP_SHARE
    const bufferTotal = Math.round(Object.values(settings.buffer).reduce((s, v) => s + v, 0) * bufferPeople)
    const grandTotal = trip.required + (settings.includeOptional ? trip.optional : 0) + bufferTotal
    const dayTotals = trip.days.map((d) => ({ id: d.day.id, label: d.day.shortLabel, required: d.required, optional: d.optional }))
    return { open, setOpen, settings, party, setAdults, setChildren, setChildHeight, setIncludeOptional, adjustBuffer, trip, bufferTotal, grandTotal, dayTotals }
  }, [open, settings, setAdults, setChildren, setChildHeight, setIncludeOptional, adjustBuffer])

  return <CashContext.Provider value={value}>{children}</CashContext.Provider>
}

export function useCash() {
  const ctx = useContext(CashContext)
  if (!ctx) throw new Error('useCash must be used inside CashProvider')
  return ctx
}
