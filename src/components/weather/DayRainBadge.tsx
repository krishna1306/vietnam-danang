import { CloudRain, Sun } from 'lucide-react'
import { useWeather } from '@/context/WeatherContext'
import { getPlace } from '@/lib/trip'
import { dayPlaceWindows } from '@/lib/weather'
import type { DayMeta } from '@/types/trip'
import { RISK_STYLE } from './weatherUi'
import { cn } from '@/lib/utils'

export function DayRainBadge({ day }: { day: DayMeta }) {
  const { data } = useWeather()
  if (!data) return <span className="h-6" />
  const windows = dayPlaceWindows(day, data)
  if (windows.length === 0) return null
  const worst = windows.reduce((a, b) => (b.summary.maxPop > a.summary.maxPop ? b : a))
  const style = RISK_STYLE[worst.summary.risk]
  const Icon = worst.summary.risk === 'low' ? Sun : CloudRain
  return (
    <span className={cn('inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold', style.box, style.text)}>
      <Icon className="h-3.5 w-3.5" />
      {worst.summary.risk === 'low' ? `Dry stops, peak rain chance ${worst.summary.maxPop}%` : `${style.label} at ${getPlace(worst.placeId).name.split(' &')[0]} (${worst.summary.maxPop}%)`}
    </span>
  )
}
