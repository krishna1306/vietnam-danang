import { motion } from 'motion/react'
import { ArrowRight, Layers } from 'lucide-react'
import { CLASSIC_PLACES } from '@/data/places'
import { cardVariants } from './DayCard'

export function OverallCard({ onOpen }: { onOpen: () => void }) {
  const tiles = CLASSIC_PLACES.slice(0, 9)

  return (
    <motion.button
      type="button"
      variants={cardVariants}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.985 }}
      onClick={onOpen}
      className="group relative flex h-[26rem] flex-col overflow-hidden rounded-[1.75rem] bg-[#06202c] text-left text-white shadow-lg ring-1 ring-border transition-shadow hover:shadow-2xl cursor-pointer"
    >
      <div className="relative grid h-[55%] grid-cols-3 gap-0.5 overflow-hidden">
        {tiles.map((p, i) => (
          <motion.img
            key={p.id}
            src={p.image}
            alt=""
            className="h-full w-full object-cover"
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.06, duration: 0.6 }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06202c] via-[#06202c]/10 to-transparent" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] font-bold backdrop-blur">
          <Layers className="h-3.5 w-3.5" />
          OVERALL
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold leading-snug">Everything on one map</h3>
        <p className="mt-1 line-clamp-2 text-sm text-white/70">
          All {CLASSIC_PLACES.length} places regardless of day, with the day each one is planned for.
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-mono text-xs text-[#FFD90F]">{CLASSIC_PLACES.length} places · 3D map</span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFD90F] text-black transition-transform group-hover:translate-x-1">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </motion.button>
  )
}
