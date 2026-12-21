import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Compass, Layers, X } from 'lucide-react'
import { useParkGuide } from '@/context/ParkGuideContext'
import { cn } from '@/lib/utils'
import { ArrivalPanel, LinesPanel, PointCard, RoutePanel } from './ParkPanels'
import { FamilyPanel, PlacesPanel } from './ParkPlaces'
import { LEVEL_VIEW } from './parkRoute'
import type { ParkView } from './ParkMap'

const ParkMap = lazy(() => import('./ParkMap'))

const TABS = [
  { id: 'route', label: 'Your route' },
  { id: 'arrival', label: 'Getting in' },
  { id: 'lines', label: 'Cable cars' },
  { id: 'places', label: 'All places' },
  { id: 'family', label: 'Family tips' },
] as const
type Tab = (typeof TABS)[number]['id']

export function ParkDeepDive() {
  const { place, close } = useParkGuide()
  const guide = place?.deepDive
  const [tab, setTab] = useState<Tab>('route')
  const [view, setView] = useState<ParkView>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [focusLine, setFocusLine] = useState<string | null>(null)
  const [showRoute, setShowRoute] = useState(true)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!place) return
    setTab('route')
    setView('all')
    setSelectedId(null)
    setFocusLine(null)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [place, close])

  const selected = guide?.points.find((p) => p.id === selectedId)
  const select = (id: string) => {
    setSelectedId(id)
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    const level = guide?.points.find((p) => p.id === id)?.level
    if (level) setView(level)
  }

  return (
    <AnimatePresence>
      {place && guide && (
        <motion.div
          key={place.id}
          role="dialog"
          aria-modal="true"
          aria-label={guide.title}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: 'spring', stiffness: 220, damping: 28 }}
          className="fixed inset-0 z-[70] flex flex-col bg-background"
        >
          <header className="flex items-start justify-between gap-3 border-b border-border bg-card px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-primary"><Compass className="h-3.5 w-3.5" />Deep dive map</span>
              <h2 className="font-display text-xl font-semibold leading-tight text-foreground sm:text-2xl">{guide.title}</h2>
              <p className="mt-1 hidden max-w-3xl text-xs leading-relaxed text-muted-foreground sm:block">{guide.intro}</p>
            </div>
            <button type="button" onClick={close} aria-label="Close deep dive" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-foreground cursor-pointer"><X className="h-5 w-5" /></button>
          </header>

          <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
            <div className="relative h-[44vh] shrink-0 lg:h-auto lg:flex-1">
              <Suspense fallback={<div className="flex h-full items-center justify-center text-sm text-muted-foreground">Loading the park map...</div>}>
                <ParkMap guide={guide} view={view} selectedId={selectedId} focusLineId={focusLine} showRoute={showRoute} onSelect={select} />
              </Suspense>
              <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 sm:bottom-9 flex justify-center px-2">
                <div className="pointer-events-auto no-scrollbar flex max-w-full gap-1.5 overflow-x-auto rounded-full bg-card/95 p-1 shadow-lg backdrop-blur">
                  {(Object.keys(LEVEL_VIEW) as ParkView[]).map((v) => (
                    <button key={v} type="button" onClick={() => setView(v)} className={cn('shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition cursor-pointer', view === v ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground')}>{LEVEL_VIEW[v].label}</button>
                  ))}
                  <button type="button" onClick={() => setShowRoute((s) => !s)} aria-pressed={showRoute} className={cn('inline-flex shrink-0 items-center gap-1 rounded-full px-3.5 py-2 text-xs font-semibold transition cursor-pointer', showRoute ? 'bg-[#E4572E] text-white' : 'text-muted-foreground')}><Layers className="h-3.5 w-3.5" />Route</button>
                </div>
              </div>
            </div>

            <div className="flex min-h-0 flex-1 flex-col border-t border-border bg-background lg:w-[28rem] lg:flex-none lg:border-l lg:border-t-0 xl:w-[32rem]">
              <nav className="no-scrollbar flex shrink-0 gap-1.5 overflow-x-auto border-b border-border px-3 py-2">
                {TABS.map((t) => (
                  <button key={t.id} type="button" onClick={() => setTab(t.id)} className={cn('shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition cursor-pointer', tab === t.id ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground ring-1 ring-border')}>{t.label}</button>
                ))}
              </nav>
              <div ref={scrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 pb-10">
                {selected && <PointCard point={selected} onClose={() => setSelectedId(null)} />}
                {tab === 'route' && <RoutePanel guide={guide} activeId={selectedId} onSelect={select} />}
                {tab === 'arrival' && <ArrivalPanel guide={guide} onSelect={select} />}
                {tab === 'lines' && <LinesPanel guide={guide} focusId={focusLine} onFocus={setFocusLine} />}
                {tab === 'places' && <PlacesPanel guide={guide} selectedId={selectedId} onSelect={select} />}
                {tab === 'family' && <FamilyPanel guide={guide} />}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
