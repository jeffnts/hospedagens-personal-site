import { useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { plans, money, whatsapp } from '@/config'
import { WavyBackground } from '@/components/ui/wavy-background'
import HeroTitle from '@/components/HeroTitle'
import Preview from '@/components/Preview'
import Chat from '@/components/Chat'

export function Hero() {
  const [paused, setPaused] = useState(false)

  return (
    <WavyBackground paused={paused}>
      <div className="wrap split [&_h2]:ml-0 [&_p+p]:mt-3.5">
        <div>
          <HeroTitle paused={paused} />
          <p className="my-6 max-w-[570px] text-[clamp(17px,1.35vw,19px)] leading-[1.58] motion-safe:animate-arrive [animation-delay:.08s]">
            Hospedagem gerenciada de aplicações, sistemas, automações e inteligência artificial,
            com segurança, desempenho e suporte técnico especializado.
          </p>
          <div className="text-[17px] text-ink motion-safe:animate-arrive [animation-delay:.16s] [&_strong]:text-[26px] [&_strong]:tracking-[-1px] [&_strong]:text-action">
            A partir de <strong>{money(plans[0].prices[0])}</strong>/mês por projeto
          </div>
          <div className="mt-[25px] grid items-center gap-3.5 sm:flex motion-safe:animate-arrive [animation-delay:.24s] max-lg:[&_a]:px-[13px] max-lg:[&_a]:text-[14px]">
            <a className="btn" href="#planos">
              Ver planos <ArrowDown />
            </a>
            <a className="btn secondary [&_svg]:text-action" href={whatsapp()}>
              <Chat />
              Falar pelo WhatsApp
            </a>
          </div>
        </div>
        <Preview paused={paused} toggle={() => setPaused(!paused)} />
      </div>
    </WavyBackground>
  )
}
