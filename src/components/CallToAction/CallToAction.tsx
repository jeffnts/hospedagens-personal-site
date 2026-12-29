import { whatsapp } from '@/config'
import { TextHoverEffect } from '@/components/ui/text-hover-effect'
import { SectionBackground } from '@/components/ui/section-background'
import Chat from '@/components/Chat'

export function CallToAction() {
  return (
    <section className="relative isolate bg-[#182652] px-[18px] pb-5 [&_h2]:text-white">
      <SectionBackground pattern="beams" />
      <h2>Vamos encontrar o plano ideal para o seu projeto?</h2>
      <a className="btn bg-[#5ce2c6] text-[#102344]" href={whatsapp()}>
        <Chat /> Conversar sobre meu projeto
      </a>
      <TextHoverEffect text="JEFFNTS.CODES" />
    </section>
  )
}
