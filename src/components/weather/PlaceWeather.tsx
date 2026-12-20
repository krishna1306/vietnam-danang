import { Droplets, RefreshCw, ShieldAlert, Umbrella } from 'lucide-react'
import { usePlaceWeather } from '@/hooks/usePlaceWeather'
import { useWeather } from '@/context/WeatherContext'
import { cn } from '@/lib/utils'
import type { DayId } from '@/types/trip'
import { WeatherOverlay } from './WeatherOverlay'
import { UvGauge } from './UvGauge'
import { RISK_STYLE, describeRain, rainAdvice, skyIcon } from './weatherUi'

interface Props {
  placeId: string
  dayId: DayId | null
  start: string
  until: string
}

export function PlaceWeatherOverlay({ placeId, dayId, start, until, chipClass = 'bottom-3 left-3' }: Props & { chipClass?: string }) {
  const { summary } = usePlaceWeather(placeId, dayId, start, until)
  if (!summary) return null
  const Icon = skyIcon(summary)
  const style = RISK_STYLE[summary.risk]
  return (
    <>
      <WeatherOverlay summary={summary} />
      <span className={`absolute ${chipClass} inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[11px] font-bold text-white backdrop-blur`}>
        <Icon className="h-3.5 w-3.5" />
        {Math.round(summary.tempAvg)}°
        <span className="inline-flex items-center gap-0.5" style={{ color: style.chip }}>
          <Droplets className="h-3 w-3" />
          {summary.maxPop}%
        </span>
      </span>
    </>
  )
}

export function PlaceWeatherPanel({ placeId, dayId, start, until }: Props) {
  const { status, summary } = usePlaceWeather(placeId, dayId, start, until)
  const { refresh } = useWeather()

  if (!summary) {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-secondary/60 px-2.5 py-2 text-[11px] text-muted-foreground">
        {status === 'error' ? (
          <>
            Forecast unavailable right now.
            <button type="button" onClick={refresh} className="inline-flex items-center gap-1 font-semibold text-primary cursor-pointer"><RefreshCw className="h-3 w-3" />Retry</button>
          </>
        ) : (
          <span className="animate-pulse">Loading live forecast for {start} to {until}...</span>
        )}
      </div>
    )
  }

  const Icon = skyIcon(summary)
  const style = RISK_STYLE[summary.risk]
  const advice = rainAdvice(summary)
  return (
    <div className={cn('flex items-center gap-3 rounded-xl px-2.5 py-2', style.box)}>
      <div className="min-w-0 flex-1">
        <div className={cn('flex items-center gap-1.5 text-[11px] font-bold', style.text)}>
          <Icon className="h-4 w-4" />
          {style.label}
        </div>
        <div className="font-mono text-[10px] text-muted-foreground">Forecast for {start} to {until}</div>
        <p className="mt-0.5 text-[11px] leading-snug text-foreground/85">{describeRain(summary)}</p>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-foreground/10" role="img" aria-label={`Rain chance ${summary.maxPop}%`}>
          <div className="h-full rounded-full transition-[width] duration-1000" style={{ width: `${Math.max(summary.maxPop, 3)}%`, background: style.bar }} />
        </div>
        {advice && (
          <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-foreground/90">
            {summary.risk === 'likely' ? <ShieldAlert className="h-3 w-3" /> : <Umbrella className="h-3 w-3" />}
            {advice}
          </p>
        )}
      </div>
      <div className="text-foreground">
        <UvGauge uv={summary.uvMax} size={66} />
      </div>
    </div>
  )
}
