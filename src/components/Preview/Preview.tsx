import { Pause, Play, CodeXml, Layers, Clock3, CalendarDays, Box } from 'lucide-react'
import { plans, cycles } from '@/config'
import ServiceOrbit from '@/components/ServiceOrbit'
import Cover from '@/components/Cover'

export function Preview({ paused, toggle }: { paused: boolean; toggle: () => void }) {
  return (
    <div className="relative mx-auto w-full max-w-[560px] p-[46px] sm:p-[66px] lg:p-[72px]">
      <ServiceOrbit paused={paused} />
      <article className="relative rounded-[22px] border bg-page p-2 shadow-[0_22px_60px_#28338f22] sm:p-3 motion-safe:animate-arrive [animation-delay:.16s]">
        <div className="flex items-center justify-between gap-1 px-1 pb-2 font-mono text-xs">
          <span className="hidden items-center gap-2 text-ink lg:flex"><CodeXml size={18} /> Meus projetos</span>
          <small className="text-[11px] sm:text-xs">Projeto de exemplo</small>
          <button
            className="grid size-8 shrink-0 place-items-center rounded-full bg-soft text-ink hover:text-accent motion-reduce:hidden"
            aria-label={paused ? 'Retomar animações da abertura' : 'Pausar animações da abertura'}
            onClick={toggle}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
        <Cover />
        <div className="mx-[4%] my-[18px] flex items-center gap-[11px] max-[400px]:mx-0 max-[400px]:gap-1 max-[400px]:text-[15px] text-[clamp(17px,1.6vw,22px)] font-[730] tracking-[-.04em] text-ink">
          <span className="hidden size-[42px] place-items-center rounded-xl border bg-soft text-accent lg:grid">
            <Layers />
          </span>
          Portal Aurora <strong className="ml-auto whitespace-nowrap rounded-full bg-[#dcfaee] max-[400px]:px-2 max-[400px]:text-[11px] px-[11px] py-1.5 text-[13px] tracking-normal text-[#07674e] before:mr-1.5 before:inline-block before:size-[7px] before:rounded-full before:bg-[#0abd85]">Ativa</strong>
        </div>
        <dl className="mx-[4%] mb-[7px] text-[12px] sm:text-[14px] lg:text-[15px] max-[400px]:[&_svg]:hidden">
          {(
            [
              [Box, 'Plano', plans[2].name],
              [CalendarDays, 'Ciclo', cycles[0]],
              [Clock3, 'Horas incluídas', plans[2].hours + ' h mensais'],
            ] as const
          ).map(([Icon, label, value]) => (
            <div className="flex items-center justify-between border-t py-3" key={label}>
              <dt className="flex items-center gap-2.5 [&_svg]:w-[18px] [&_svg]:text-accent">
                <Icon />
                {label}
              </dt>
              <dd className="font-[630] text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </article>
    </div>
  )
}
