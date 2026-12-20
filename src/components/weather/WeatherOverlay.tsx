import { useMemo } from 'react'
import type { WindowSummary } from '@/lib/weather'

function tintFor(s: WindowSummary) {
  const layers: string[] = []
  if (s.night) layers.push('rgba(8, 16, 42, 0.4)')
  if (s.kind === 'clear' && !s.night) layers.push('linear-gradient(160deg, rgba(255, 205, 110, 0.22), transparent 60%)')
  if (s.kind === 'cloudy') layers.push('rgba(70, 90, 112, 0.28)')
  if (s.kind === 'fog') layers.push('rgba(225, 232, 238, 0.28)')
  if (s.kind === 'drizzle') layers.push(`rgba(50, 70, 95, ${0.2 + s.intensity * 0.2})`)
  if (s.kind === 'rain') layers.push(`rgba(32, 50, 78, ${0.3 + s.intensity * 0.25})`)
  if (s.kind === 'storm') layers.push('rgba(20, 28, 50, 0.6)')
  return layers
}

const cloudSpecs = [
  { top: '6%', w: 120, h: 38, dur: 26, delay: -4 },
  { top: '24%', w: 160, h: 46, dur: 34, delay: -16 },
  { top: '2%', w: 100, h: 30, dur: 22, delay: -9 },
]

export function WeatherOverlay({ summary, className = '' }: { summary: WindowSummary | null; className?: string }) {
  const drops = useMemo(() => {
    if (!summary) return []
    const wet = summary.kind === 'rain' || summary.kind === 'storm'
    const drizzle = summary.kind === 'drizzle'
    if (!wet && !drizzle) return []
    const count = wet ? 16 + Math.round(summary.intensity * 34) : 6 + Math.round(summary.intensity * 16)
    return Array.from({ length: count }, (_, i) => ({
      left: `${(i * 37 + 11) % 100}%`,
      height: 10 + (i % 3) * 6,
      duration: (wet ? 0.5 : 0.95) + ((i * 13) % 10) / 28,
      delay: -(((i * 7) % 10) / 10) * (wet ? 0.8 : 1.4),
      opacity: 0.45 + ((i * 3) % 5) / 10,
    }))
  }, [summary])

  if (!summary) return null
  const { kind, night } = summary
  const cloudCount = kind === 'clear' ? 0 : kind === 'partly' ? 1 : kind === 'cloudy' || kind === 'fog' ? 2 : 3
  const cloudColor = kind === 'rain' || kind === 'storm' || kind === 'drizzle' ? 'rgba(62, 78, 100, 0.85)' : night ? 'rgba(120, 135, 165, 0.5)' : 'rgba(255, 255, 255, 0.7)'

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {tintFor(summary).map((bg, i) => (
        <div key={i} className="absolute inset-0" style={{ background: bg }} />
      ))}
      {night && (kind === 'clear' || kind === 'partly') && (
        <>
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="wx-star" style={{ left: `${(i * 29 + 7) % 92}%`, top: `${(i * 17 + 5) % 50}%`, animationDelay: `${(i % 5) * 0.4}s` }} />
          ))}
          <span className="wx-moon" />
        </>
      )}
      {!night && (kind === 'clear' || kind === 'partly') && <span className="wx-sun" />}
      {cloudSpecs.slice(0, cloudCount).map((c, i) => (
        <span key={i} className="wx-cloud" style={{ top: c.top, width: c.w, height: c.h, background: cloudColor, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }} />
      ))}
      {kind === 'fog' && (
        <>
          <span className="wx-fog" style={{ top: '18%' }} />
          <span className="wx-fog" style={{ top: '52%', animationDelay: '-6s' }} />
        </>
      )}
      {drops.map((d, i) => (
        <i key={i} className="wx-drop" style={{ left: d.left, height: d.height, opacity: d.opacity, animationDuration: `${d.duration}s`, animationDelay: `${d.delay}s` }} />
      ))}
      {kind === 'storm' && <span className="wx-flash" />}
    </div>
  )
}
