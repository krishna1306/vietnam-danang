import { useCallback, useEffect, useState } from 'react'

const SPOTTED_KEY = 'danang-trip-spotted-icons-v1'

export function useSpottedIcons() {
  const [spotted, setSpotted] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem(SPOTTED_KEY) ?? '{}')
    } catch {
      return {}
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(SPOTTED_KEY, JSON.stringify(spotted))
    } catch {
      // storage unavailable: progress simply is not persisted
    }
  }, [spotted])

  const toggle = useCallback((placeId: string, title: string) => {
    const key = `${placeId}::${title}`
    setSpotted((prev) => ({ ...prev, [key]: !prev[key] }))
  }, [])

  const isSpotted = useCallback((placeId: string, title: string) => Boolean(spotted[`${placeId}::${title}`]), [spotted])

  return { isSpotted, toggle }
}
