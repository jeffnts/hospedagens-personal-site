// Adaptação do Vortex da Aceternity UI para os temas da página.
// https://ui.aceternity.com/components/vortex
import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { createNoise3D } from 'simplex-noise'

const colors = ['#14b8a6', '#38bdf8', '#6366f1', '#a78bfa', '#3b82f6']

export function Vortex() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const setAnimationPaused = useRef<(value: boolean) => void>(() => {})

  useEffect(() => {
    const surface = canvas.current
    const ctx = surface?.getContext('2d')
    if (!surface || !ctx) return

    const noise = createNoise3D()
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let time = 0
    let visible = false
    let stopped = false
    let frame = 0
    let previous = 0

    function spawn() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        speed: 1 + Math.random() * 2.5,
        size: 0.7 + Math.random() * 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 40 + Math.random() * 120,
      }
    }
    let particles: ReturnType<typeof spawn>[] = []

    function draw() {
      if (!ctx) return
      // Apaga aos poucos o traço anterior para formar as caudas.
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0,0,0,.095)'
      ctx.fillRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'source-over'
      ctx.lineCap = 'round'
      time += 0.003
      for (const p of particles) {
        const angle = noise(p.x / 420, p.y / 340, time) * Math.PI * 1.8
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        p.x += Math.cos(angle) * p.speed
        p.y += Math.sin(angle) * p.speed
        ctx.lineTo(p.x, p.y)
        ctx.lineWidth = p.size
        ctx.strokeStyle = p.color
        ctx.stroke()
        if (--p.life <= 0 || p.x < 0 || p.y < 0 || p.x > width || p.y > height) {
          Object.assign(p, spawn())
        }
      }
    }

    function animate(now: number) {
      if (now - previous >= 32) {
        previous = now
        draw()
      }
      frame = requestAnimationFrame(animate)
    }

    function sync() {
      cancelAnimationFrame(frame)
      if (visible && !document.hidden && !reduced.matches && !stopped) {
        frame = requestAnimationFrame(animate)
      }
    }

    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width
      height = entry.contentRect.height
      const scale = Math.min(window.devicePixelRatio, 1.5)
      surface.width = Math.round(width * scale)
      surface.height = Math.round(height * scale)
      ctx.scale(scale, scale)
      particles = Array.from({ length: Math.min(700, width * height / 980) }, spawn)
      for (let i = 0; i < 12; i++) draw()
    })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    setAnimationPaused.current = (value) => {
      stopped = value
      sync()
    }
    observer.observe(surface)
    resize.observe(surface)
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      setAnimationPaused.current = () => {}
      resize.disconnect()
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-radial-[at_50%_120%] from-halo/50 to-transparent to-75%">
        <canvas
          ref={canvas}
          className="size-full opacity-55 [mask-image:linear-gradient(transparent_0%,black_10%,#0004_38%_78%,black_96%)] dark:opacity-85 dark:drop-shadow-[0_0_3px_#818cf8]"
        />
      </div>
      <button

        type="button"
        aria-pressed={paused}
        aria-label="Pausar animação de fundo"
        onClick={() => {
          setAnimationPaused.current(!paused)
          setPaused(!paused)
        }}
        className="absolute top-3 right-[5%] grid size-8 place-items-center rounded-full border bg-page text-ink hover:text-accent motion-reduce:hidden"
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </>
  )
}
