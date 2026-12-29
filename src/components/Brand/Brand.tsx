import { CodeXml } from 'lucide-react'

export function Brand() {
  return (
    <a className="flex items-center gap-1 font-[850] tracking-[-1px] sm:gap-[9px] sm:text-[21px] [&_b]:text-accent [&_svg]:text-accent max-sm:[&_svg]:w-[23px]" href="/">
      <CodeXml size={31} strokeWidth={2.7} />
      <span>
        JEFFNTS<b>.CODES</b>
      </span>
    </a>
  )
}
