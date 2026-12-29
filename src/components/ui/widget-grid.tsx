// Kokonut UI · Widget Grid, @dorianbaffier (MIT)
// https://kokonutui.com/docs/cards/bento-grid
// Layout fixo para leitura dos benefícios, sem controles de edição.
import type { LucideIcon } from 'lucide-react'
import { BackgroundGradient } from '@/components/ui/background-gradient'

type Benefit = readonly [LucideIcon, string, string]

export function WidgetGrid({ items }: { items: readonly Benefit[] }) {
  return (
    <div className="@container/wg my-9 w-full text-left">
      <div className="grid grid-cols-1 gap-4 @xl/wg:grid-cols-2 @4xl/wg:grid-cols-6">
        {items.map(([Icon, title, text], index) => (
          <article
            key={title}
            className={`group/cell card-motion relative rounded-2xl hover:shadow-lg @xl/wg:last:col-span-2 ${index < 3 ? '@4xl/wg:col-span-2' : '@4xl/wg:col-span-3 @4xl/wg:last:col-span-3'}`}
          >
            <BackgroundGradient index={index}>
              <div className="absolute top-0 right-0 h-24 w-36 bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-size-[9px_9px] text-accent/25 mask-radial-[100%_100%_at_100%_0%] mask-radial-from-15% mask-radial-to-100%" />
              <div className="relative flex h-full flex-col gap-3 p-6">
                <h3 className="m-0 flex items-center gap-3 text-[19px]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border bg-soft text-accent group-hover/cell:bg-accent group-hover/cell:text-page motion-safe:transition-colors">
                    <Icon size={21} aria-hidden="true" className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/cell:scale-110 motion-safe:group-hover/cell:-rotate-6" />
                  </span>
                  {title}
                </h3>
                <p className="text-[15px]">{text}</p>
              </div>
            </BackgroundGradient>
          </article>
        ))}
      </div>
    </div>
  )
}
