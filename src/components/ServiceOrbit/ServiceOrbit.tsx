import { useEffect, useId, useState, type CSSProperties } from 'react'
import { Activity, Bot, Cloud, Database, ShieldCheck, Workflow } from 'lucide-react'

const services = [
  [Cloud, 'Hospedagem', 'text-blue-600 dark:text-blue-400',
    'Cuidamos da infraestrutura para manter seu site ou sistema online.'],
  [ShieldCheck, 'Segurança', 'text-action',
    'Certificados SSL protegem os dados trocados entre o navegador e seu site.'],
  [Database, 'Banco de dados', 'text-violet-600 dark:text-violet-400',
    'Gerenciamos o banco que armazena e organiza os dados da sua aplicação.'],
  [Workflow, 'Automações', 'text-orange-600 dark:text-orange-400',
    'Conecte ferramentas para automatizar tarefas como enviar avisos após um cadastro.'],
  [Bot, 'Chatbots', 'text-accent',
    'Automatize respostas e encaminhe conversas para sua equipe pelo WhatsApp.'],
  [Activity, 'Monitoramento', 'text-cyan-700 dark:text-cyan-400',
    'Acompanhamos a infraestrutura para identificar problemas que afetam sua aplicação.'],
] as const

type Tooltip = { index: number; below: boolean; left: string }

export function ServiceOrbit({ paused }: { paused: boolean }) {
  const id = useId()
  const [tip, setTip] = useState<Tooltip | null>(null)

  useEffect(() => {
    if (!tip) return
    function close() {
      setTip(null)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', close)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', close)
    }
  }, [tip])

  function show(button: HTMLButtonElement, index: number) {
    const bounds = button.parentElement!.getBoundingClientRect()
    const icon = button.getBoundingClientRect()
    const x = icon.left + icon.width / 2
    // Keep the tooltip inside the orbit even on narrow screens.
    const width = Math.min(232, bounds.width)
    const center = Math.max(bounds.left + width / 2, Math.min(x, bounds.right - width / 2))
    setTip({
      index,
      below: icon.top + icon.height / 2 < bounds.top + bounds.height / 2,
      left: `calc(50% + ${center - x}px)`,
    })
  }

  return (
    <div
      className="absolute inset-[18px] [--bend:38px] sm:inset-6 sm:[--bend:65px] lg:[--bend:82px]"
    >
      <div className="absolute inset-0 rounded-(--bend) border border-accent/35" />
      <div className="absolute -inset-2 rounded-[calc(var(--bend)+8px)] border border-dashed border-accent/20" />
      {services.map(([Icon, name, color, description], index) => (
        <button
          key={name}
          type="button"
          aria-label={name}
          aria-describedby={tip?.index === index ? id : undefined}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') show(event.currentTarget, index)
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === 'mouse') setTip(null)
          }}
          onFocus={(event) => {
            if (event.currentTarget.matches(':focus-visible')) show(event.currentTarget, index)
          }}
          onBlur={() => setTip(null)}
          onClick={(event) => show(event.currentTarget, index)}
          className={`absolute top-0 left-0 grid size-8 place-items-center rounded-full border bg-page shadow-[0_3px_14px_#273a8926] [offset-path:inset(0_round_var(--bend))] [offset-rotate:0deg] motion-safe:animate-orbit sm:size-11 ${color} ${tip?.index === index ? 'z-10 ring-2 ring-current' : ''}`}
          style={{
            '--start': `${(index * 100) / services.length + 3}%`,
            offsetDistance: 'var(--start)',
            animationPlayState: paused || tip ? 'paused' : 'running',
          } as CSSProperties}
        >
          <Icon className="size-[17px] sm:size-[22px]" />
          {tip?.index === index && (
            <span
              role="tooltip"
              id={id}
              style={{ left: tip.left }}
              className={`absolute w-[min(232px,75vw)] -translate-x-1/2 text-left ${tip.below ? 'top-full pt-2' : 'bottom-full pb-2'}`}
            >
              <span className="block rounded-xl border bg-page px-4 py-3 text-[13px] leading-relaxed text-copy shadow-xl motion-safe:animate-open">
                <strong className="mb-1 block text-sm">{name}</strong>
                {description}
              </span>
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
