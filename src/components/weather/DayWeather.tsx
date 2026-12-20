import { motion } from 'motion/react'
import { CloudRain, RefreshCw, Sun } from 'lucide-react'
import { useWeather } from '@/context/WeatherContext'
import { toMinutes } from '@/lib/hours'
import { getPlace } from '@/lib/trip'
import { DAY_DATE, dayPlaceWindows, formatHour, locationAt, uvLevel, type HourPoint } from '@/lib/weather'
import type { DayMeta } from '@/types/trip'
import { RISK_STYLE, describeRain, rainAdvice, skyIcon } from './weatherUi'
import { cn } from '@/lib/utils'

const FIRST_HOUR = 6
const LAST_HOUR = 22
const HOURS = Array.from({ length: LAST_HOUR - FIRST_HOUR + 1 }, (_, i) => FIRST_HOUR + i)
const barColor = (pop: number) => (pop >= 60 ? '#2b7fd6' : pop >= 30 ? '#e0a100' : '#3fae5a')

export function DayWeather({ day }: { day: DayMeta }) {
  const { status, data, fetchedAt, refresh } = useWeather()
  const date = DAY_DATE[day.id]

  if (!data) {
    return (
      <section className="rounded-2xl border border-border bg-card/90 px-4 py-3 text-sm text-muted-foreground">
        {status === 'error' ? (
          <span className="flex items-center gap-2">
            Live rain forecast is unavailable right now.
            <button type="button" onClick={refresh} className="inline-flex items-center gap-1 font-semibold text-primary cursor-pointer"><RefreshCw className="h-3.5 w-3.5" />Retry</button>
          </span>
        ) : (
          <span className="animate-pulse">Loading the live rain forecast...</span>
        )}
      </section>
    )
  }

  const windows = dayPlaceWindows(day, data)
  const risky = windows.filter((w) => w.summary.risk !== 'low')
  const flight = day.schedule.find((i) => i.kind === 'flight')
  const flightMin = flight ? toMinutes(flight.time) : null
  const inDaNang = (hour: number) => {
    if (!flight || flightMin === null) return true
    return flight.kind === 'flight' && flight.mode === 'arrive' ? (hour + 1) * 60 > flightMin : hour * 60 < flightMin
  }
  const hourly = HOURS.map((hour) => {
    const loc = locationAt(day, hour * 60 + 30)
    const point = inDaNang(hour) ? data[loc]?.[date]?.find((p) => p.hour === hour) : undefined
    return { hour, loc, point }
  })
  const strong = hourly.filter((h): h is { hour: number; loc: string; point: HourPoint } => !!h.point && h.point.uv >= 6)
  const peakUv = hourly.reduce((best, h) => (h.point && h.point.uv > (best?.point?.uv ?? -1) ? h : best), hourly[0])
  const span = LAST_HOUR + 1 - FIRST_HOUR

  return (
    <section className="rounded-3xl border border-border bg-card/90 p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
          <CloudRain className="h-5 w-5 text-sky-500" />
          Rain watch and UV
        </h2>
        <span className="font-mono text-[11px] text-muted-foreground">
          Live from Open-Meteo{fetchedAt ? ` · updated ${fetchedAt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}` : ''}
        </span>
      </div>

      <div className="mt-3 space-y-2">
        {windows.length === 0 ? (
          <p className="rounded-xl bg-secondary/60 px-3 py-2.5 text-sm text-muted-foreground">No timed outdoor stops today. The chart shows the hourly rain chance where you will be.</p>
        ) : risky.length === 0 ? (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 px-3 py-2.5 text-sm font-medium text-emerald-700 dark:text-emerald-300">
            <Sun className="h-4 w-4" />
            No rain risk at any of today&apos;s planned stops.
          </div>
        ) : (
          risky.map((w) => {
            const place = getPlace(w.placeId)
            const style = RISK_STYLE[w.summary.risk]
            const Icon = skyIcon(w.summary)
            const advice = rainAdvice(w.summary)
            return (
              <motion.div key={w.placeId} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className={cn('flex items-start gap-3 rounded-xl px-3 py-2.5', style.box)}>
                <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', style.text)} />
                <div className="text-sm">
                  <div className={cn('font-semibold', style.text)}>{style.label} at {place.name}</div>
                  <div className="text-xs text-foreground/85">{w.start} to {w.until}. {describeRain(w.summary)} {advice}</div>
                </div>
              </motion.div>
            )
          })
        )}
      </div>

      <div className="mt-4 overflow-x-auto no-scrollbar">
        <div className="min-w-[34rem]">
          <div className="flex h-24 items-end gap-1">
            {hourly.map(({ hour, point }, i) => (
              <div key={hour} className="relative flex h-full flex-1 flex-col items-center justify-end" title={point ? `${formatHour(hour)}: ${point.pop}% chance, ${point.mm.toFixed(1)} mm` : ''}>
                {point && point.mm >= 0.3 && <span className="mb-0.5 font-mono text-[9px] text-sky-600 dark:text-sky-300">{point.mm.toFixed(1)}</span>}
                <motion.div
                  className="w-full rounded-t-md"
                  style={{ background: point ? barColor(point.pop) : 'transparent', opacity: 0.9 }}
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max(point?.pop ?? 0, 3) * 0.78}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18, delay: i * 0.03 }}
                />
              </div>
            ))}
          </div>
          <div className="mt-1 flex gap-1">
            {hourly.map(({ hour, point }) => {
              const level = point ? uvLevel(point.uv) : null
              return (
                <div key={hour} className="flex flex-1 flex-col items-center gap-0.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full font-mono text-[9px] font-bold text-white" style={{ background: level && point && point.uv >= 0.5 ? level.color : 'transparent', color: point && point.uv >= 0.5 ? '#fff' : 'transparent' }}>
                    {point ? Math.round(point.uv) : ''}
                  </span>
                  <span className="font-mono text-[9px] text-muted-foreground">{hour % 12 === 0 ? 12 : hour % 12}{hour < 12 ? 'a' : 'p'}</span>
                </div>
              )
            })}
          </div>
          <div className="relative mt-2 h-7">
            {windows.map((w) => {
              const left = ((toMinutes(w.start) / 60 - FIRST_HOUR) / span) * 100
              const width = ((toMinutes(w.until) - toMinutes(w.start)) / 60 / span) * 100
              return (
                <div key={`${w.placeId}-${w.start}`} className="absolute top-0 flex h-6 items-center overflow-hidden rounded-md px-1.5 text-[10px] font-semibold text-white" style={{ left: `${Math.max(left, 0)}%`, width: `${Math.min(width, 100 - left)}%`, background: RISK_STYLE[w.summary.risk].bar }}>
                  <span className="truncate">{getPlace(w.placeId).name}</span>
                </div>
              )
            })}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-muted-foreground">
            <span>Bars: chance of rain (mm above)</span>
            <span>Circles: UV index</span>
            <span>Strips: your stops, coloured by rain risk</span>
            {flight && <span>Hours spent flying are left blank</span>}
          </div>
        </div>
      </div>

      {strong.length > 0 && peakUv.point && (
        <p className="mt-3 rounded-xl bg-orange-500/10 px-3 py-2 text-xs text-foreground/90">
          <strong>UV peaks at {peakUv.point.uv.toFixed(1)} ({uvLevel(peakUv.point.uv).label})</strong> around {formatHour(peakUv.hour)}. UV is 6 or more from {formatHour(strong[0].hour)} to {formatHour(strong[strong.length - 1].hour + 1)}. {uvLevel(peakUv.point.uv).advice}
        </p>
      )}
    </section>
  )
}
