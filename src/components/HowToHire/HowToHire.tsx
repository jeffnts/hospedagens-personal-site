import { client, hosting, whatsapp } from '@/config'
import { Vortex } from '@/components/ui/vortex'

export function HowToHire() {
  return (
    <section className="relative isolate bg-soft">
      <Vortex />
      <div className="wrap">
        <h2>Como contratar</h2>
        <ol className="mt-10 grid gap-9 text-left [counter-reset:step] md:grid-cols-3">
          <li className="reveal before:mb-2.5 before:block before:text-[28px] before:font-bold before:text-accent before:[counter-increment:step] before:content-['0'_counter(step)]">
            Conte <a href={whatsapp()}>pelo WhatsApp</a> o que deseja hospedar para avaliarmos a
            compatibilidade.
          </li>
          <li className="reveal before:mb-2.5 before:block before:text-[28px] before:font-bold before:text-accent before:[counter-increment:step] before:content-['0'_counter(step)]">
            Escolha o plano e a periodicidade. Com o projeto cadastrado, conclua a contratação{' '}
            <a href={hosting}>no painel via Pix</a>.
          </li>
          <li className="reveal before:mb-2.5 before:block before:text-[28px] before:font-bold before:text-accent before:[counter-increment:step] before:content-['0'_counter(step)]">
            Acompanhe status, vencimentos, renovações, pagamentos, saldos de horas, utilização e
            expirações na <a href={client}>área do cliente</a>.
          </li>
        </ol>
      </div>
    </section>
  )
}
