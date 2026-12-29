// Adaptado de https://ui.aceternity.com/components/bento-grid
import type { ReactNode } from 'react'

export function BentoGrid({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto my-10 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 md:grid-cols-3">
      {children}
    </div>
  )
}

type BentoItem = {
  title: string
  description: string
  header: ReactNode
  icon: ReactNode
  className?: string
}

export function BentoGridItem({ title, description, header, icon, className = '' }: BentoItem) {
  return (
    <article className={`group/bento card-motion flex flex-col gap-5 overflow-hidden rounded-2xl border bg-page p-4 hover:border-accent/40 hover:shadow-lg ${className}`}>
      {header}
      <div className="px-2 pb-2 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/bento:translate-x-1">
        <h3 className="mt-0 flex items-center gap-2.5">{icon}{title}</h3>
        <p className="text-[15px]">{description}</p>
      </div>
    </article>
  )
}
