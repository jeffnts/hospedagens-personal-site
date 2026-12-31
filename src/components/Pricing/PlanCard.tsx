import { useHydrated } from '@/hooks/useHydrated'
// Kokonut UI · Boarding Pass e Metric Card, @dorianbaffier (MIT)
// https://kokonutui.com/docs/cards/boarding-pass
// https://kokonutui.com/docs/cards/metric-card
import { Clock3, ArrowUpRight } from 'lucide-react'
import { money, whatsapp, type plans } from '@/config'

const DIGIT = /[0-9]/
const DIGITS = Array.from({ length: 10 }, (_, i) => i)

function RollingNumber({ value }: { value: string }) {
  const chars = value.split('')
  return (
    <span aria-hidden data-nosnippet="" className='inline-flex whitespace-pre leading-none tabular-nums'>
      {chars.map((char, i) => {
        // Keyed from the right, so units stay put when the length changes.
        const key = chars.length - i
        if (!DIGIT.test(char)) {
          return <span key={`s${key}`}>{char}</span>
        }
        return (
          <span
            className='relative inline-block h-[1em] overflow-hidden leading-none'
            key={`d${key}`}
          >
            <span className='invisible'>0</span>
            <span
              className='absolute inset-x-0 top-0 flex flex-col transition-transform duration-[380ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none'
              style={{ transform: `translateY(-${Number(char) * 10}%)` }}
            >
              {DIGITS.map((d) => (
                <span className='block h-[1em] leading-none' key={d}>
                  {d}
                </span>
              ))}
            </span>
          </span>
        )
      })}
    </span>
  )
}


const colors: Record<string, string> = {
  teal: '[--tone:var(--color-action)]',
  blue: '[--tone:#2866cb] dark:[--tone:#74adff]',
  purple: '[--tone:#7543d5] dark:[--tone:#bd9aff]',
  amber: '[--tone:#bd7100] dark:[--tone:#ffbe55]',
}

type PlanProps = {
  plan: (typeof plans)[number]
  cycle: number
  months: number
  discount: number
  card: boolean
}

export function PlanCard({ plan, cycle, months, discount, card }: PlanProps) {
  const hydrated = useHydrated()
  const base = plan.prices[0]
  const total = Math.round(base * months * (100 - discount) / 100)
  const price = money(Math.round(total / months))
  const prices = plan.prices.with(cycle, total)

  return (
    <article className={`card-motion group/pass flex min-w-0 flex-col overflow-hidden rounded-[22px] border bg-page text-[15px] shadow-sm hover:border-(--tone) hover:shadow-lg focus-within:border-(--tone) focus-within:shadow-lg ${colors[plan.color]}`}>
      <div className="flex flex-1 flex-col bg-linear-to-b from-(--tone)/10 to-transparent to-50% p-5 sm:p-6 lg:px-5">
        <h3 className="mt-0 mb-4 flex items-center gap-3 text-[22px]">
          <span aria-hidden="true" className="flex h-6 items-end gap-[3px] text-(--tone)">
            {[0, 1, 2, 4].map((hours, i) => (
              <i
                key={hours}
                className={`w-1.5 origin-bottom rounded-sm bg-current motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/pass:scale-y-115 motion-safe:group-focus-within/pass:scale-y-115 ${hours > plan.hours ? 'opacity-20' : ''}`}
                style={{ height: 9 + i * 5, transitionDelay: `${i * 40}ms` }}
              />
            ))}
          </span>
          {plan.name}
        </h3>
        <p className="flex-1">{plan.text}</p>
        {discount > 0 && (
          <span className="mt-7 text-sm">
            <s>{money(base)}/mês</s>
            <b className="ml-2 text-(--tone)">−{discount}%</b>
          </span>
        )}
        <strong className={`${discount ? 'mt-2' : 'mt-7'} flex items-baseline gap-1 text-[clamp(26px,2.25vw,32px)] font-bold tracking-tight`}>
          <span className={hydrated ? 'sr-only' : 'leading-none tabular-nums'}>{price}</span>
          {hydrated && <RollingNumber value={price} />}
          <span className="text-sm font-normal tracking-normal">/mês</span>
        </strong>
        {months > 1 && (
          <span key={cycle} className="mt-2 text-sm motion-safe:animate-period">
            {money(total)} antecipados por {months} meses
          </span>
        )}
        {card && (
          <small className="mt-2 text-xs leading-relaxed">
            Pagamento em 1x no cartão de crédito via Mercado Pago, com renovação automática a cada ciclo.
          </small>
        )}
      </div>
      <div className="relative mx-4 border-t-2 border-dashed" aria-hidden="true">
        {['-left-7', '-right-7'].map(side => (
          <span key={side} className={`absolute -top-3 size-[22px] rounded-full border bg-soft ${side}`} />
        ))}
      </div>
      <div className="p-5">
        <p className="mb-5 flex min-h-10 items-center gap-2.5 text-sm font-semibold text-ink">
          <Clock3 size={19} className="shrink-0 text-(--tone)" aria-hidden="true" />
          {plan.hours ? plan.hours + ' h mensais de desenvolvimento' : 'Sem horas mensais incluídas'}
        </p>
        <a className="btn h-12 w-full gap-1.5 px-1 text-[14px]" href={whatsapp({ ...plan, prices }, cycle)}>
          Quero o plano {plan.name}
          <ArrowUpRight aria-hidden="true" className="size-4! motion-safe:transition-transform motion-safe:group-hover/pass:translate-x-0.5" />
        </a>
      </div>
    </article>
  )
}
