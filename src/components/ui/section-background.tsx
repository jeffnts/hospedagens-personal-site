// Adaptações dos padrões Grid & Dot, Background Lines e Background Beams
// https://ui.aceternity.com/components
import { useId } from 'react'

type Pattern = 'lines' | 'grid' | 'rings' | 'dots' | 'beams'

function LightPaths({ pattern }: { pattern: 'lines' | 'beams' }) {
  const gradient = useId()
  const isFooter = pattern === 'beams'
  const count = 18
  const curves = Array.from({ length: count }, (_, i) => {
    const y = i * 15
    if (isFooter) {
      return `M${-360 + i * 54} -20 C${200 + i * 42} 350 ${480 + i * 42} 20 ${1100 + i * 54} 540`
    }
    return `M-10 ${40 + y} C330 ${500 - y} 420 ${360 + y} 720 340 S1140 ${-120 + y} 1450 ${240 - y}`
  })

  return (
    <svg
      viewBox="0 0 1440 500"
      preserveAspectRatio="none"
      fill="none"
      className={`w-full ${pattern === 'lines'
        ? 'h-[480px] [mask-image:linear-gradient(90deg,black,transparent_34%_66%,black)]'
        : 'h-full'}`}
    >
      <defs>
        <linearGradient id={gradient}>
          <stop stopColor={isFooter ? '#5eead4' : 'var(--color-action)'} />
          <stop offset=".52" stopColor={isFooter ? '#818cf8' : 'var(--color-accent)'} />
          <stop offset="1" stopColor={isFooter ? '#c4b5fd' : '#388cf5'} />
        </linearGradient>
      </defs>
      {curves.map((d, index) => (
        <g key={index} stroke={`url(#${gradient})`}>
          <path d={d} vectorEffect="non-scaling-stroke" opacity={.16} />
          {index % 3 === 0 && (
            <path
              d={d}
              pathLength={100}
              strokeDasharray="12 88"
              strokeDashoffset={-index * 5}
              strokeWidth="2"
              strokeLinecap="round"
              opacity={isFooter ? .65 : .28}
              className="scroll-beam"
            />
          )}
        </g>
      ))}
    </svg>
  )
}

export function SectionBackground({ pattern }: { pattern: Pattern }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden [view-timeline-name:--section]"
    >
      {pattern === 'grid' && (
        <div className="absolute inset-0 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-size-[48px_48px] text-accent/10 [mask-image:linear-gradient(to_right,black,transparent_37%_63%,black)]" />
      )}
      {pattern === 'dots' && (
        <div className="absolute inset-0 bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-size-[16px_16px] text-accent/25 [mask-image:radial-gradient(ellipse_44%_64%_at_0%_60%,black,transparent)]" />
      )}
      {pattern === 'rings' && (
        <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_center,currentColor_0_1px,transparent_1px_32px)] text-action/15 [mask-image:radial-gradient(circle,black_15%,transparent_65%)] max-md:translate-y-1/4 md:translate-x-[24%]">
          <div className="size-full bg-radial from-halo/70 to-transparent to-65%" />
        </div>
      )}
      {pattern === 'beams' && (
        <div className="absolute inset-0 bg-radial-[at_75%_100%] from-indigo-500/35 to-transparent to-70%" />
      )}
      {(pattern === 'lines' || pattern === 'beams') && (
        <LightPaths pattern={pattern} />
      )}
    </div>
  )
}
