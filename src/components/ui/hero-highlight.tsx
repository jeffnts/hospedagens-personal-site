// Adaptado de https://ui.aceternity.com/components/hero-highlight
import type { ReactNode } from 'react'

export function Highlight({ children }: { children: ReactNode }) {
  return (
    <span className="relative isolate whitespace-nowrap before:absolute before:inset-x-0 before:bottom-[.08em] before:-z-1 before:h-[.28em] before:origin-left before:-rotate-2 before:bg-linear-to-r before:from-teal-300/60 before:to-teal-200/40 motion-safe:before:animate-marker">
      {children}
    </span>
  )
}
