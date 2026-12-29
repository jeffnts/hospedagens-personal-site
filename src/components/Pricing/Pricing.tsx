import { useState } from 'react'
import { ShieldCheck, Activity, HardDrive, Headset, Zap } from 'lucide-react'
import { plans, cycles, discounts, whatsapp } from '@/config'
import { WidgetGrid } from '@/components/ui/widget-grid'
import { PlanCard } from '@/components/ui/plan-card'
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

export function Pricing() {
  const [cycle, setCycle] = useState(0)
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
        <fieldset className="mx-auto mt-2.5 mb-[22px] inline-flex rounded-[15px] border bg-page p-[5px]" aria-label="Periodicidade de pagamento">
          {cycles.map((c, i) => (
            <label className="relative grid content-center rounded-[10px] px-3 py-[9px] text-sm font-semibold has-checked:bg-ink has-checked:text-page sm:block sm:px-[18px] sm:py-2.5 sm:text-base" key={c}>
              <input className="absolute opacity-0" type="radio" name="cycle" checked={cycle === i} onChange={() => setCycle(i)} />
              {c}
              {i > 0 && <small className="sm:ml-1.5">−{discounts[i]}%</small>}
            </label>
          ))}
        </fieldset>
        <p>
          Valores por projeto. As horas mensais são iguais em todos os ciclos e não se acumulam.
        </p>
        <div className="cards" aria-live="polite">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} cycle={cycle} />
          ))}
        </div>
        <p>
          Tem necessidades específicas? <a href={whatsapp()}>Solicitar avaliação ↗</a>
        </p>
      </div>
    </section>
  )
}
