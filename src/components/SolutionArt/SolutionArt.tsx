import { ArrowRight, CalendarCheck, Mail, MessageCircle, MousePointer2, Webhook } from 'lucide-react'

function Illustration({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div className="relative top-6 w-4/5 max-w-[430px] -rotate-2 rounded-t-xl border bg-page p-3 shadow-xl">
          <div className="mb-3 flex gap-1 border-b pb-2">
            {['bg-rose-400','bg-amber-400','bg-teal-400'].map(color => (
              <i key={color} className={`size-2 rounded-full ${color}`} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 p-1">
            <div className="space-y-2 pt-1">
              <div className="h-3 w-3/4 rounded bg-ink" />
              <div className="h-2 rounded bg-line" />
              <div className="h-2 w-2/3 rounded bg-line" />
              <div className="h-5 w-1/2 rounded bg-accent" />
            </div>
            <div className="relative h-24 overflow-hidden rounded-lg bg-linear-to-br from-indigo-400 to-indigo-800">
              <div className="absolute top-3 right-5 size-8 rounded-full bg-amber-100" />
              <div className="absolute top-11 -left-3 size-36 rotate-45 bg-violet-400" />
            </div>
          </div>
          <MousePointer2 className="absolute bottom-6 left-1/4 fill-teal-400 text-ink" />
        </div>
      )
    case 1:
      return (
        <div className="rounded-lg bg-[#111c37] px-5 py-4 font-mono text-sm text-indigo-100 shadow-lg">
          <span className="text-teal-300">POST</span> /contatos
          <div className="mt-2 text-violet-300">{'{ "origem": "site" }'}</div>
        </div>
      )
    case 2:
      return (
        <div className="flex items-center gap-2 text-action">
          {[Webhook, Mail, CalendarCheck].map((Icon, i) => (
            <div key={i} className="flex items-center gap-2">
              {i > 0 && <ArrowRight size={16} />}
              <Icon className="size-11 rounded-xl border bg-page p-2.5 shadow-sm" />
            </div>
          ))}
        </div>
      )
    case 3:
      return (
        <div className="flex flex-col gap-2 text-[13px]">
          <span className="mr-6 rounded-xl rounded-bl-none bg-page px-3 py-2 shadow-sm">Posso agendar uma visita?</span>
          <span className="ml-6 rounded-xl rounded-br-none bg-teal-800 px-3 py-2 text-white">Qual dia você prefere?</span>
        </div>
      )
    case 4:
      return (
        <div className="flex items-center gap-1">
          {Array.from({length: 35}, (_, i) => (
            <i key={i} className="w-1 rounded-full bg-linear-to-b from-violet-400 to-indigo-600"
              style={{ height: 8 + Math.abs(Math.sin(i * 1.6) * Math.sin(i * .27)) * 72 }} />
          ))}
        </div>
      )
    case 5:
      return (
        <div className="grid grid-cols-2 gap-x-6 gap-y-1 rounded-xl border bg-page p-4 font-mono text-[13px] shadow-md">
          <b className="text-accent">clientes</b><span>id</span>
          <span>nome</span><span>texto</span>
          <span>cadastro</span><span>data</span>
        </div>
      )
    default:
      return (
        <div className="flex items-center gap-3 font-mono text-sm text-ink">
          <MessageCircle className="text-action" />
          <span className="rounded-lg border bg-page px-3 py-2 shadow-sm">Sua ideia</span>
          <span className="w-8 border-t border-dashed border-accent sm:w-20" />
          <span className="rounded-lg bg-accent px-3 py-2 text-page">&lt;/&gt;</span>
        </div>
      )
  }
}

export function SolutionArt({ index }: { index: number }) {
  return (
    <div aria-hidden="true" className="grid h-36 place-items-center overflow-hidden rounded-xl bg-soft bg-[radial-gradient(var(--color-line)_1px,transparent_1px)] bg-size-[14px_14px]">
      <div className="grid w-full place-items-center motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/bento:scale-105">
        <Illustration index={index} />
      </div>
    </div>
  )
}
