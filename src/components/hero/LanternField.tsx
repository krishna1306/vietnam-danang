import { useEffect, useRef } from 'react'

interface Lantern {
  x: number
  y: number
  size: number
  speed: number
  sway: number
  phase: number
  hue: number
}

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function LanternField({ count = 26 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const rand = mulberry32(2212)
    let width = 0
    let height = 0
    let frame = 0
    let visible = true
    let last = performance.now()

    const lanterns: Lantern[] = Array.from({ length: count }, () => ({
      x: rand(),
      y: rand(),
      size: 5 + rand() * 11,
      speed: 0.008 + rand() * 0.016,
      sway: 6 + rand() * 18,
      phase: rand() * Math.PI * 2,
      hue: 18 + rand() * 28,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)
      for (const l of lanterns) {
        const px = l.x * width + Math.sin(time / 2200 + l.phase) * l.sway
        const py = l.y * height
        const flicker = 0.82 + Math.sin(time / 260 + l.phase * 3) * 0.18
        const glow = ctx.createRadialGradient(px, py, 0, px, py, l.size * 3.4)
        glow.addColorStop(0, `hsla(${l.hue}, 100%, 62%, ${0.5 * flicker})`)
        glow.addColorStop(1, `hsla(${l.hue}, 100%, 55%, 0)`)
        ctx.fillStyle = glow
        ctx.fillRect(px - l.size * 3.4, py - l.size * 3.4, l.size * 6.8, l.size * 6.8)
        ctx.fillStyle = `hsla(${l.hue + 6}, 100%, ${66 * flicker}%, 0.92)`
        ctx.beginPath()
        ctx.roundRect(px - l.size * 0.45, py - l.size * 0.6, l.size * 0.9, l.size * 1.2, l.size * 0.35)
        ctx.fill()
      }
    }

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64)
      last = now
      if (visible) {
        for (const l of lanterns) {
          l.y -= (l.speed * dt) / height
          if (l.y < -0.08) {
            l.y = 1.08
            l.x = rand()
          }
        }
        draw(now)
      }
      frame = requestAnimationFrame(tick)
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(canvas)

    if (reduced) draw(0)
    else frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      io.disconnect()
    }
  }, [count])

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
}
