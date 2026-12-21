import { Layers, Mountain, Play, Scan, Square } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MapControlsProps {
  satellite: boolean
  relief: boolean
  touring: boolean
  canTour: boolean
  onToggleSatellite: () => void
  onToggleRelief: () => void
  onToggleTour: () => void
  onOverview: () => void
}

const base =
  'inline-flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-xs sm:py-1.5 font-semibold shadow-lg backdrop-blur transition cursor-pointer'

export function MapControls(p: MapControlsProps) {
  return (
    <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-2">
      <button type="button" onClick={p.onToggleSatellite} className={cn(base, p.satellite ? 'bg-accent text-accent-foreground' : 'bg-card/90 text-foreground hover:bg-card')}>
        <Layers className="h-3.5 w-3.5" />
        {p.satellite ? 'Satellite' : 'Street'}
      </button>
      <button type="button" onClick={p.onToggleRelief} className={cn(base, p.relief ? 'bg-primary text-primary-foreground' : 'bg-card/90 text-foreground hover:bg-card')}>
        <Mountain className="h-3.5 w-3.5" />
        3D
      </button>
      <button type="button" onClick={p.onOverview} className={cn(base, 'bg-card/90 text-foreground hover:bg-card')}>
        <Scan className="h-3.5 w-3.5" />
        Overview
      </button>
      {p.canTour && (
        <button type="button" onClick={p.onToggleTour} className={cn(base, p.touring ? 'bg-[#FFD90F] text-black' : 'bg-card/90 text-foreground hover:bg-card')}>
          {p.touring ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {p.touring ? 'Stop' : 'Fly through'}
        </button>
      )}
    </div>
  )
}
