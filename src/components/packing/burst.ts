import { animate } from 'animejs'

const COLORS = ['#FFD90F', '#37d67a', '#37a6e6', '#ff7a59', '#b07fe3']

export function burst(origin: HTMLElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rect = origin.getBoundingClientRect()
  const host = document.createElement('div')
  host.style.cssText = `position:fixed;left:${rect.left + rect.width / 2}px;top:${rect.top + rect.height / 2}px;width:0;height:0;pointer-events:none;z-index:70`
  document.body.appendChild(host)
  const dots = Array.from({ length: 14 }, (_, i) => {
    const dot = document.createElement('span')
    const size = 5 + (i % 3) * 2
    dot.style.cssText = `position:absolute;left:${-size / 2}px;top:${-size / 2}px;width:${size}px;height:${size}px;border-radius:${i % 2 ? '50%' : '2px'};background:${COLORS[i % COLORS.length]}`
    host.appendChild(dot)
    return dot
  })
  dots.forEach((dot, i) => {
    const angle = (i / dots.length) * Math.PI * 2 + (i % 2) * 0.2
    const dist = 34 + (i % 4) * 9
    animate(dot, {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist - 6,
      rotate: (i % 2 ? 1 : -1) * 220,
      scale: [1, 0],
      opacity: [1, 0],
      duration: 650 + (i % 3) * 90,
      ease: 'outCubic',
    })
  })
  window.setTimeout(() => host.remove(), 1000)
}
