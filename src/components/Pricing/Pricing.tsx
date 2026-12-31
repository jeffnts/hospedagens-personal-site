import { useState } from 'react'
import { ShieldCheck, Activity, HardDrive, Headset, Zap, CreditCard, createLucideIcon } from 'lucide-react'
import { plans, cycles, whatsapp } from '@/config'
import { WidgetGrid } from '@/components/ui/widget-grid'
import { PlanCard } from './PlanCard'
import { SectionBackground } from '@/components/ui/section-background'

const benefits = [
  [
    Zap,
    'Alto desempenho',
    'Gerenciamos a hospedagem e dimensionamos os recursos para cada projeto.',
  ],
  [ShieldCheck, 'Segurança', 'Certificados SSL protegem a comunicação com a aplicação.'],
  [HardDrive, 'Backups automáticos', 'Criamos cópias de segurança conforme a política do serviço.'],
  [Activity, 'Monitoramento', 'Acompanhamos a infraestrutura para identificar problemas.'],
  [Headset, 'Suporte especializado', 'Nossa equipe técnica atende em horário comercial.'],
] as const

const discounts = {
  pix: { monthly: 0, biannual: 10, annual: 15 },
  card: { monthly: 0, biannual: 5, annual: 10 },
}

const periods = [
  { key: 'monthly', months: 1 },
  { key: 'biannual', months: 6 },
  { key: 'annual', months: 12 },
] as const

const Pix = createLucideIcon('Pix', [
  ['path', { key: 'outline', d: 'M10 3Q12 1 14 3L21 10Q23 12 21 14L14 21Q12 23 10 21L3 14Q1 12 3 10Z' }],
  ['path', { key: 'cross', d: 'M5 8h2l9 8h3M5 16h2l9-8h3' }],
])

const methods = [
  { key: 'pix', label: 'Pix', Icon: Pix },
  { key: 'card', label: 'Cartão de crédito', Icon: CreditCard },
] as const

const selector = 'inline-flex flex-col rounded-[15px] border bg-page p-[5px] sm:flex-row'
const option = 'relative flex items-center justify-center gap-2 cursor-pointer rounded-[10px] px-4 py-3 text-sm font-semibold has-checked:bg-ink has-checked:text-page has-focus-visible:outline-2 sm:px-[18px] sm:py-2.5 sm:text-base'

export function Pricing() {
  const [cycle, setCycle] = useState(0)
  const [payment, setPayment] = useState<keyof typeof discounts>('pix')
  const rates = discounts[payment]
  const period = periods[cycle]
  return (
    <section id="planos" className="relative isolate bg-soft">
      <SectionBackground pattern="grid" />
      <div className="wrap">
        <h2>O que está incluído em todos os planos</h2>
        <WidgetGrid items={benefits} />
        <p>
          As aplicações operam continuamente, inclusive fora do horário de atendimento. O serviço
          não oferece acesso administrativo direto aos servidores.
        </p>
        <hr className="my-16" />
        <h2>Quanto tempo de desenvolvimento seu projeto precisa por mês?</h2>
        <div className="mx-auto mt-2.5 mb-[22px] flex max-w-sm flex-col justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
          <fieldset className={selector} aria-label="Forma de pagamento">
            {methods.map(({ key, label, Icon }) => (
              <label key={key} className={option}>
                <input className="sr-only" type="radio" name="payment" checked={payment === key} onChange={() => setPayment(key)} />
                <Icon size={18} aria-hidden="true" />
                {label}
              </label>
            ))}
          </fieldset>
          <fieldset className={selector} aria-label="Periodicidade de pagamento">
            {cycles.map((c, i) => (
              <label className={`${option} sm:block`} key={c}>
                <input className="sr-only" type="radio" name="cycle" checked={cycle === i} onChange={() => setCycle(i)} />
                {c}
                {i > 0 && <small className="sm:ml-1.5">−{rates[periods[i].key]}%</small>}
              </label>
            ))}
          </fieldset>
        </div>
        <p>
          Valores por projeto. As horas mensais são iguais em todos os ciclos e não se acumulam.
        </p>
        <div className="cards" aria-live="polite">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} cycle={cycle} months={period.months}
              discount={rates[period.key]} card={payment === 'card'} />
          ))}
        </div>
        <p>
          Tem necessidades específicas? <a href={whatsapp()}>Solicitar avaliação ↗</a>
        </p>
      </div>
    </section>
  )
}
