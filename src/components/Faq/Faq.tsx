import { useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { faq, whatsapp } from '@/config'
import { Highlight } from '@/components/ui/hero-highlight'
import { SectionBackground } from '@/components/ui/section-background'

export function Faq() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="duvidas" className="wrap relative isolate grid items-start gap-8 text-left md:grid-cols-[1fr_1.85fr] md:gap-16">
      <SectionBackground pattern="dots" />
      <div className="md:sticky md:top-32">
        <h2 className="mx-0">Perguntas <Highlight>frequentes</Highlight></h2>
        <p>Tem uma dúvida sobre seu projeto?</p>
        <a href={whatsapp()} className="mt-2 inline-flex items-center gap-1">
          Falar pelo WhatsApp <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="divide-y divide-dashed divide-line border-y border-dashed">
        {faq.map(([question, answer], index) => {
          const expanded = active === index
          const id = 'resposta-' + index
          return (
            <div key={question} className={expanded ? 'bg-soft' : ''}>
              <h3 className="m-0 text-base leading-snug font-semibold sm:text-lg">
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={id}
                  className="flex w-full scroll-mt-24 items-center justify-between gap-4 px-3 py-5 text-left hover:text-accent sm:px-5"
                  onClick={() => setActive(expanded ? null : index)}
                >
                  {question}
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full border motion-safe:transition-colors ${expanded ? 'border-accent bg-accent text-page' : 'bg-page text-accent'}`}>
                    <Plus size={18} className={`motion-safe:transition-transform ${expanded ? 'rotate-45' : ''}`} />
                  </span>
                </button>
              </h3>
              <div
                id={id}
                hidden={!expanded}
                className="px-3 pb-6 sm:px-5 sm:pr-16 motion-safe:animate-open"
              >
                <p>{answer}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
