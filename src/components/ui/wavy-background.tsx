// Adaptado de https://ui.aceternity.com/components/wavy-background
import { useEffect, useRef, type ReactNode } from 'react'
import { createNoise3D } from 'simplex-noise'

const colors = ['#38bdf8', '#818cf8', '#9061f9', '#4361ee', '#2dd4bf']

export function WavyBackground({ children, paused }: { children: ReactNode; paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const phase = useRef(0)

  useEffect(() => {
    const surface = canvas.current
    const ctx = surface?.getContext('2d')
    if (!surface || !ctx) return

    // A mesma curva é preservada ao pausar, retomar ou redimensionar.
    let seed = 83
    const noise = createNoise3D(() => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    })
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let frame = 0
    let previous = 0

    function draw() {
      if (!ctx || !surface) return
      const { width, height } = surface
      ctx.clearRect(0, 0, width, height)
      const amplitude = Math.min(height * 0.24, width * 0.32)
      const t = phase.current
      colors.forEach((color, i) => {
        ctx.beginPath()
        ctx.strokeStyle = color
        ctx.lineWidth = Math.min(width * 0.09, height * 0.085)
        for (let x = -40; x <= width + 44; x += 4) {
          const u = x / width
          const center = height * (0.8 - u * 0.37)
          const wave = Math.sin(u * 7 + t + i * 0.4) * 0.68 + noise(u * 1.7, i * 0.32, t * 0.55)
          ctx.lineTo(x, center + wave * amplitude)
        }
        ctx.stroke()
      })
    }

    function animate(now: number) {
      const delta = now - previous
      if (delta >= 32) {
        phase.current += Math.min(delta, 64) * 0.00032
        previous = now
        draw()
      }
      frame = requestAnimationFrame(animate)
    }

    function sync() {
      cancelAnimationFrame(frame)
      if (!paused && !reduced.matches && visible && !document.hidden) {
        previous = performance.now()
        frame = requestAnimationFrame(animate)
      }
    }

    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      // A baixa resolução é suficiente para as faixas desfocadas.
      surface.width = Math.round(width / 2)
      surface.height = Math.round(height / 2)
      draw()
    })
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    resize.observe(surface)
    visibility.observe(surface)
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visibility.disconnect()
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [paused])

  return (
    <section className="relative isolate overflow-hidden border-b bg-linear-to-br from-page to-soft max-sm:py-11 md:py-20">
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 size-full opacity-40 blur-[14px] [mask-image:linear-gradient(to_bottom,#0002_25%,black_64%)] md:[mask-image:linear-gradient(105deg,#0003_28%,black_67%)] dark:opacity-50"
      />
      {children}
    </section>
  )
}
