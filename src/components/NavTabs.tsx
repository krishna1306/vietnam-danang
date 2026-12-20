import { motion } from 'motion/react'
import { Compass, Luggage, Map as MapIcon, Moon, Sun, Wallet } from 'lucide-react'
import { useCash } from '@/context/CashContext'
import { TRIP_DAYS } from '@/data/itinerary'
import { cn } from '@/lib/utils'
import type { TripView } from '@/types/trip'

interface NavTabsProps {
  view: TripView
  onChange: (view: TripView) => void
  dark: boolean
  onToggleTheme: () => void
}

export function NavTabs({ view, onChange, dark, onToggleTheme }: NavTabsProps) {
  const { setOpen: openCash } = useCash()
  const tabs: Array<{ id: TripView; label: string; sub?: string; icon?: React.ReactNode }> = [
    { id: 'journey', label: 'Journey', icon: <Compass className="h-4 w-4" /> },
    { id: 'all', label: 'All Places', icon: <MapIcon className="h-4 w-4" /> },
    ...TRIP_DAYS.map((d) => ({ id: d.id as TripView, label: d.shortLabel, sub: `${d.weekday} ${d.dayNumber}` })),
    { id: 'packing', label: 'Packing', icon: <Luggage className="h-4 w-4" /> },
  ]

  return (
    <nav
      aria-label="Trip sections"
      className="sticky top-3 z-40 mx-auto w-full max-w-fit"
    >
      <div className="no-scrollbar flex max-w-[calc(100vw-1.5rem)] items-center gap-1 overflow-x-auto rounded-full border border-border bg-card/80 p-1.5 shadow-xl backdrop-blur-xl">
        {tabs.map((tab) => {
          const active = view === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'relative flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm',
                active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {active && (
                <motion.span
                  layoutId="nav-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-primary shadow-md"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                {tab.icon}
                <span>{tab.label}</span>
                {tab.sub && <span className={cn('hidden font-mono text-[10px] sm:inline', active ? 'opacity-80' : 'opacity-60')}>{tab.sub}</span>}
              </span>
            </button>
          )
        })}
        <button
          type="button"
          onClick={() => openCash(true)}
          aria-label="Open cash to carry breakdown"
          className="ml-1 flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#FFD90F] px-3 text-xs font-bold text-black transition hover:brightness-95 cursor-pointer"
        >
          <Wallet className="h-4 w-4" />
          <span className="hidden sm:inline">Cash</span>
        </button>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={dark ? 'Switch to sunlit theme' : 'Switch to lantern night theme'}
          className="ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition hover:bg-secondary hover:text-foreground cursor-pointer"
        >
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </nav>
  )
}
