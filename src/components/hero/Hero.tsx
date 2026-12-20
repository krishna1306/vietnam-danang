import { useState } from 'react'
import { HeroHeader } from './HeroHeader'
import { HeroScene } from './HeroScene'

export function Hero({ dark, onToggleTheme }: { dark: boolean; onToggleTheme: () => void }) {
  const [leg, setLeg] = useState<'outbound' | 'return'>('outbound')

  return (
    <header className="relative rounded-[2.25rem] bg-[#06202c] p-4 sm:p-6">
      <div className="pointer-events-none absolute inset-0 rounded-[2.25rem] bg-[radial-gradient(ellipse_at_top_left,rgba(255,217,15,0.12),transparent_55%)]" />
      <HeroHeader dark={dark} onToggleTheme={onToggleTheme} />
      <HeroScene leg={leg} onChange={setLeg} />
    </header>
  )
}
