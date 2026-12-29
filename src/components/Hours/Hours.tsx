import { useState } from 'react'
import { ArrowUpRight, Plus, Minus } from 'lucide-react'
import { hosting, money, hourly, validity } from '@/config'
import { SectionBackground } from '@/components/ui/section-background'

export function Hours() {
  const [value, setValue] = useState('1')
  const count = Number(value)
  const valid = count > 0 && Number.isSafeInteger(count * hourly) && Number.isInteger(count)
  return (
    <section id="horas" className="wrap split relative isolate [&_h2]:ml-0 [&_p+p]:mt-3.5">
      <SectionBackground pattern="rings" />
      <div>
        <h2>Precisa de mais horas de desenvolvimento?</h2>
        <p>
          Contrate horas adicionais para implementar novas funcionalidades, realizar ajustes,
          melhorar suas automações e evoluir seus projetos sem precisar mudar de plano.
        </p>
        <p>
          Você pode pedir ajustes no formulário do site, integrar o sistema de vendas ao atendimento
          ou automatizar o envio de avisos. O tempo necessário depende do escopo de cada pedido.
        </p>
        <p>Escolha a quantidade de horas, selecione seu projeto e realize o pagamento via Pix.</p>
        <p>
          As horas adquiridas ficam disponíveis após a confirmação do pagamento e possuem validade
          de {validity} dias.
        </p>
        <p>
          Cada compra tem validade independente de {validity} dias corridos. Os descontos da
          hospedagem não se aplicam.
        </p>
      </div>
      <div className="reveal grid w-full max-w-[430px] justify-self-center gap-4 rounded-[19px] border bg-soft p-[18px] text-[15px] sm:p-8">
        <h3>{money(hourly)} por hora</h3>
        <label htmlFor="amount">Quantidade de horas</label>
        <div className="flex items-center justify-between rounded-xl border bg-page [&_button]:flex [&_button]:p-3 [&_input]:w-1/2 [&_input]:text-center">
          <button
            aria-label="Diminuir"
            disabled={!valid || count <= 1}
            onClick={() => setValue(String(count - 1))}
          >
            <Minus />
          </button>
          <input
            id="amount"
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            required
            aria-invalid={!valid}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button aria-label="Aumentar" onClick={() => setValue(String(valid ? count + 1 : 1))}>
            <Plus />
          </button>
        </div>
        <output className="text-[28px] font-bold tracking-[-1px] text-ink">
          {valid ? 'Total de ' + money(count * hourly) : 'Informe uma quantidade inteira positiva.'}
        </output>
        <a className="btn" href={hosting}>
          Comprar horas no painel <ArrowUpRight />
        </a>
        <small>No painel, informe novamente a quantidade, escolha o projeto e pague via Pix.</small>
      </div>
    </section>
  )
}
