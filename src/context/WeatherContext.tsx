import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { fetchWeather, type WeatherData } from '@/lib/weather'

type Status = 'loading' | 'ready' | 'error'

interface WeatherState {
  status: Status
  data: WeatherData | null
  fetchedAt: Date | null
  refresh: () => void
}

const WeatherContext = createContext<WeatherState>({ status: 'loading', data: null, fetchedAt: null, refresh: () => {} })

const REFRESH_MS = 30 * 60 * 1000
const STALE_MS = 15 * 60 * 1000

export function WeatherProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>('loading')
  const [data, setData] = useState<WeatherData | null>(null)
  const [fetchedAt, setFetchedAt] = useState<Date | null>(null)
  const lastFetch = useRef(0)

  const load = useCallback(async () => {
    try {
      const next = await fetchWeather()
      lastFetch.current = Date.now()
      setData(next)
      setFetchedAt(new Date())
      setStatus('ready')
    } catch {
      setStatus((s) => (s === 'ready' ? s : 'error'))
    }
  }, [])

  useEffect(() => {
    void load()
    const timer = window.setInterval(() => void load(), REFRESH_MS)
    const onVisible = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastFetch.current > STALE_MS) void load()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [load])

  const refresh = useCallback(() => {
    setStatus((s) => (s === 'error' ? 'loading' : s))
    void load()
  }, [load])

  const value = useMemo(() => ({ status, data, fetchedAt, refresh }), [status, data, fetchedAt, refresh])
  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>
}

export const useWeather = () => useContext(WeatherContext)
