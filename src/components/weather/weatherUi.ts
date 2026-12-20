import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudMoon, CloudRain, CloudSun, Moon, Sun, type LucideIcon } from 'lucide-react'
import { formatHour, type RainRisk, type WindowSummary } from '@/lib/weather'

export function skyIcon(s: WindowSummary): LucideIcon {
  switch (s.kind) {
    case 'clear': return s.night ? Moon : Sun
    case 'partly': return s.night ? CloudMoon : CloudSun
    case 'cloudy': return Cloud
    case 'fog': return CloudFog
    case 'drizzle': return CloudDrizzle
    case 'rain': return CloudRain
    case 'storm': return CloudLightning
  }
}

export const RISK_STYLE: Record<RainRisk, { label: string; box: string; text: string; bar: string; chip: string }> = {
  low: { label: 'Dry', box: 'bg-emerald-500/10', text: 'text-emerald-700 dark:text-emerald-300', bar: '#3fae5a', chip: '#9be7ae' },
  possible: { label: 'Rain possible', box: 'bg-amber-500/15', text: 'text-amber-700 dark:text-amber-300', bar: '#e0a100', chip: '#ffd36b' },
  likely: { label: 'Rain likely', box: 'bg-sky-500/15', text: 'text-sky-700 dark:text-sky-300', bar: '#2b7fd6', chip: '#8cc4ff' },
}

export function describeRain(s: WindowSummary) {
  const at = formatHour(s.popHour)
  if (s.risk === 'low') return `Looks dry. Peak chance of rain is ${s.maxPop}%.`
  const mm = s.totalMm >= 0.5 ? `, about ${s.totalMm.toFixed(1)} mm in total` : ''
  const lead = s.risk === 'likely' ? 'Rain likely' : 'Rain possible'
  return `${lead}: up to ${s.maxPop}% around ${at}${mm}.`
}

export function rainAdvice(s: WindowSummary) {
  if (s.risk === 'likely') return 'Bring a poncho or umbrella and keep an indoor backup in mind.'
  if (s.risk === 'possible') return 'Pack a light poncho.'
  return ''
}
