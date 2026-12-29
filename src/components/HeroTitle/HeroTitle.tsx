import { useEffect, useState } from 'react'
import { headlineInterval, headlines } from '@/config'
import { Highlight } from '@/components/ui/hero-highlight'

export function HeroTitle({ paused }: { paused: boolean }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (paused) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number | undefined

    function sync() {
      window.clearInterval(timer)
      if (reduced.matches || document.hidden) return
      timer = window.setInterval(() => {
        setCurrent((index) => (index + 1) % headlines.length)
      }, headlineInterval)
    }

    sync()
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.clearInterval(timer)
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [paused])

  return (
    <h1 className="motion-safe:animate-arrive">
      Muito mais que hospedagem.{' '}
      <span className="sr-only">{headlines[0].join('')}</span>
      <span aria-hidden="true" className="grid text-accent">
        {headlines.map(([start, word, end], index) => (
          <span
            key={word}
            className={`col-start-1 row-start-1 motion-safe:transition-[opacity,translate] motion-safe:duration-300 ${
              current === index
                ? 'opacity-100 motion-safe:delay-200'
                : 'pointer-events-none opacity-0 select-none motion-safe:-translate-y-2'
            }`}
          >
            {start}<Highlight>{word}</Highlight>{end}
          </span>
        ))}
      </span>
    </h1>
  )
}
