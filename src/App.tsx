import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import type { DayId, Place, TripView } from '@/types/trip'
import { getDay } from '@/lib/trip'
import { useDarkMode } from '@/hooks/useDarkMode'
import { useSpottedIcons } from '@/hooks/useSpottedIcons'
import { Hero } from '@/components/hero/Hero'
import { NavTabs } from '@/components/NavTabs'
import { JourneyView } from '@/components/journey/JourneyView'
import { DayView } from '@/components/day/DayView'
import { AllPlacesView } from '@/components/places/AllPlacesView'
import { PlaceDetailDrawer } from '@/components/PlaceDetailDrawer'
import { WeatherProvider } from '@/context/WeatherContext'
import { CashProvider } from '@/context/CashContext'
import { CashDrawer } from '@/components/cash/CashDrawer'
import { ParkGuideProvider } from '@/context/ParkGuideContext'
import { ParkDeepDive } from '@/components/park/ParkDeepDive'

const PackingView = lazy(() => import('@/components/packing/PackingView'))

export function App() {
  const [view, setView] = useState<TripView>('journey')
  const [drawerPlace, setDrawerPlace] = useState<Place | null>(null)
  const [focusStayToken, setFocusStayToken] = useState(0)
  const { dark, toggle } = useDarkMode()
  const { isSpotted, toggle: toggleSpotted } = useSpottedIcons()

  const navigate = useCallback((next: TripView) => setView(next), [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [view])

  const showStay = useCallback(() => {
    setFocusStayToken((n) => n + 1)
    setView('all')
  }, [])

  return (
    <WeatherProvider>
    <CashProvider>
    <ParkGuideProvider>
    <MotionConfig reducedMotion="user">
      <div className="coastal-grain min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-7xl space-y-8 px-3 py-4 sm:px-6 lg:px-8 lg:py-8">
          {view === 'journey' && <Hero dark={dark} onToggleTheme={toggle} />}

          <NavTabs view={view} onChange={navigate} dark={dark} onToggleTheme={toggle} />

          <AnimatePresence mode="wait">
            <motion.main
              key={view}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              {view === 'journey' && <JourneyView onNavigate={navigate} onShowStay={showStay} />}
              {view === 'all' && (
                <AllPlacesView
                  focusStayToken={focusStayToken}
                  onOpenGuide={setDrawerPlace}
                  onOpenDay={(id: DayId) => navigate(id)}
                  spottedCount={(p) => p.iconsToSpot.filter((i) => isSpotted(p.id, i.title)).length}
                />
              )}
              {view === 'packing' && (
                <Suspense fallback={<p className="py-20 text-center text-sm text-muted-foreground">Opening your packing list...</p>}>
                  <PackingView />
                </Suspense>
              )}
              {view !== 'journey' && view !== 'all' && view !== 'packing' && (
                <DayView day={getDay(view)} onOpenGuide={setDrawerPlace} onNavigate={navigate} />
              )}
            </motion.main>
          </AnimatePresence>

          <footer className="border-t border-border/80 pb-4 pt-6 text-center text-xs text-muted-foreground">
            <p>Da Nang Coastal Atlas · Dec 22 to 26 · No personal data stored · Static site</p>
            <p className="mt-1">Map tiles by OpenFreeMap (OSM), terrain by AWS Open Data, satellite by Esri. Photos from Wikimedia Commons. Packing list synced from the owner's own inventory. Live weather by <a className="underline" href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo.com</a> (CC BY 4.0).</p>
          </footer>
        </div>

        <CashDrawer />
        <ParkDeepDive />
        <PlaceDetailDrawer place={drawerPlace} onClose={() => setDrawerPlace(null)} isIconSpotted={isSpotted} onToggleSpottedIcon={toggleSpotted} />
      </div>
    </MotionConfig>
    </ParkGuideProvider>
    </CashProvider>
    </WeatherProvider>
  )
}

export default App
