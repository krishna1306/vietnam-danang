import { useCallback, useEffect, useState } from 'react'

export type PackMode = 'out' | 'back'
type Checks = Record<PackMode, Record<string, boolean>>

const KEY = 'danang-packing-v1'
const EMPTY: Checks = { out: {}, back: {} }

function load(): Checks {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...EMPTY, ...(JSON.parse(raw) as Partial<Checks>) }
  } catch {
    // storage unavailable
  }
  return EMPTY
}

export function usePackingState() {
  const [checks, setChecks] = useState<Checks>(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(checks))
    } catch {
      // ignore
    }
  }, [checks])

  const toggle = useCallback((mode: PackMode, id: string) => setChecks((c) => ({ ...c, [mode]: { ...c[mode], [id]: !c[mode][id] } })), [])
  const reset = useCallback((mode: PackMode) => setChecks((c) => ({ ...c, [mode]: {} })), [])
  return { checks, toggle, reset }
}
