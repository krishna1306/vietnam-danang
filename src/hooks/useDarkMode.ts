import { useCallback, useEffect, useState } from 'react'

const THEME_KEY = 'danang-trip-theme'

export function useDarkMode() {
  const [dark, setDark] = useState<boolean>(() => localStorage.getItem(THEME_KEY) === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light')
  }, [dark])

  const toggle = useCallback(() => setDark((d) => !d), [])
  return { dark, toggle }
}
