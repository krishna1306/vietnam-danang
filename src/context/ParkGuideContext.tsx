import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Place } from '@/types/trip'

interface ParkGuideState {
  place: Place | null
  open: (place: Place) => void
  close: () => void
}

const Ctx = createContext<ParkGuideState | null>(null)

export function ParkGuideProvider({ children }: { children: ReactNode }) {
  const [place, setPlace] = useState<Place | null>(null)
  const value = useMemo(() => ({ place, open: setPlace, close: () => setPlace(null) }), [place])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useParkGuide() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useParkGuide must be used inside ParkGuideProvider')
  return ctx
}
