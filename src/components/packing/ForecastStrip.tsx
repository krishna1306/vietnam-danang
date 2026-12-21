import { motion } from 'motion/react'
import { CloudRain, CloudSun, Droplets, Sun } from 'lucide-react'
import { useWeather } from '@/context/WeatherContext'
import { daySnapshots } from '@/lib/packingWeather'
import { getPlace } from '@/lib/trip'
import { uvLevel } from '@/lib/weather'
import { cn } from '@/lib/utils'

const RAIN_STYLE = { low: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300', possible: 'bg-amber-500/20 text-amber-800 dark:text-amber-300', likely: 'bg-sky-500/20 text-sky-800 dark:text-sky-300' }

export function ForecastStrip() {
  const { data, status } = useWeather()
  if (!data) return <p className="text-xs text-white/70">{status === 'error' ? 'Live forecast unavailable. The list shows every weather item as recommended.' : 'Loading the live forecast...'}</p>
  const snaps = daySnapshots(data)
  return (
    <div className="no-scrollbar -mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0">
      {snaps.map((s, i) => {
        const Icon = s.rain === 'likely' ? CloudRain : s.rain === 'possible' ? CloudSun : Sun
        return (
          <motion.div key={s.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }} className="min-w-[4.9rem] flex-1 shrink-0 snap-start whitespace-nowrap rounded-2xl bg-white/12 p-2 text-center backdrop-blur" title={s.worstPlace ? `Worst: ${getPlace(s.worstPlace).name}` : undefined}>
            <div className="font-mono text-[10px] uppercase tracking-wider text-white/75">{s.label}</div>
            <Icon className={cn('mx-auto my-1 h-6 w-6', s.rain === 'likely' ? 'animate-bounce text-sky-200' : s.rain === 'possible' ? 'text-amber-200' : 'text-yellow-200')} />
            <div className="font-mono text-xs font-bold text-white">{s.tMin ?? '-'}-{s.tMax ?? '-'}°</div>
            <div className={cn('mt-1 inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold', RAIN_STYLE[s.rain])}><Droplets className="h-2.5 w-2.5" />{s.maxPop}%</div>
            <div className="mt-0.5 text-[10px] font-semibold" style={{ color: uvLevel(s.uvMax).color }}>UV {s.uvMax.toFixed(0)}</div>
          </motion.div>
        )
      })}
    </div>
  )
}
