import type { ReactNode } from 'react'
import { motion } from 'motion/react'

interface TimelineRowProps {
  time: string
  icon: ReactNode
  color: string
  isLast: boolean
  children: ReactNode
}

export function TimelineRow({ time, icon, color, isLast, children }: TimelineRowProps) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ type: 'spring', stiffness: 140, damping: 20 }}
      className="grid grid-cols-[2.5rem_1fr] gap-x-2.5 sm:grid-cols-[5.4rem_3.25rem_1fr] sm:gap-x-3"
    >
      <div className="hidden pt-2.5 text-right font-mono text-xs font-semibold text-muted-foreground sm:block sm:text-sm">{time}</div>
      <div className="relative flex justify-center">
        {!isLast && (
          <motion.span
            aria-hidden
            className="absolute bottom-[-0.5rem] top-11 w-[3px] origin-top rounded-full"
            style={{ background: `linear-gradient(to bottom, ${color}, color-mix(in srgb, ${color} 15%, transparent))` }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
          />
        )}
        <motion.span
          className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-white shadow-lg ring-4 ring-background sm:h-11 sm:w-11"
          style={{ background: color }}
          initial={{ scale: 0, rotate: -90 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
        >
          {icon}
        </motion.span>
      </div>
      <div className="min-w-0 pb-7">
        <div className="mb-1.5 font-mono text-xs font-bold tracking-wide text-primary sm:hidden">{time}</div>
        {children}
      </div>
    </motion.li>
  )
}
