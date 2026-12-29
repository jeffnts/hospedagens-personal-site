// Adaptado de https://ui.aceternity.com/components/background-gradient
import type { ReactNode } from 'react'

const gradient = [
  'radial-gradient(circle farthest-side at 0 100%, #00ccb1, transparent)',
  'radial-gradient(circle farthest-side at 100% 0, #7b61ff, transparent)',
  'radial-gradient(circle farthest-side at 100% 100%, #ffc414, transparent)',
  'radial-gradient(circle farthest-side at 0 0, #1ca0fb, #4338ca)',
].join(', ')

export function BackgroundGradient({ children, index }: { children: ReactNode; index: number }) {
  const style = { backgroundImage: gradient, animationDelay: `${-index * 1.3}s` }
  const layer = 'pointer-events-none absolute inset-0 rounded-[18px] bg-size-[260%_260%] motion-safe:animate-card-gradient'

  return (
    <div className="group/gradient relative isolate h-full p-[2px]">
      <div
        aria-hidden="true"
        style={style}
        className={`${layer} opacity-25 blur-lg group-hover/gradient:opacity-55 motion-safe:transition-opacity motion-safe:duration-500`}
      />
      <div aria-hidden="true" style={style} className={layer} />
      <div className="relative h-full overflow-hidden rounded-2xl bg-page">{children}</div>
    </div>
  )
}
