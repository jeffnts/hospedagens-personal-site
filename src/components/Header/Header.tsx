import { UserRound } from 'lucide-react'
import { client } from '@/config'
import { Navbar } from '@/components/ui/resizable-navbar'
import Brand from '@/components/Brand'
import ThemeToggle from '@/components/ThemeToggle'

const nav = [
  ['solucoes', 'Soluções'],
  ['planos', 'Planos'],
  ['horas', 'Horas de desenvolvimento'],
  ['duvidas', 'Dúvidas'],
] as const

export function Header() {
  return (
    <Navbar
      items={nav}
      brand={<Brand />}
      actions={
        <>
          <ThemeToggle />
          <a
            className="btn secondary h-[37px] rounded-full px-[9px] text-xs whitespace-nowrap max-[405px]:w-[37px] max-[405px]:p-0 sm:h-[43px] sm:px-[17px] sm:text-[15px]"
            href={client}
          >
            <UserRound className="max-sm:hidden max-[405px]:block" />
            <span className="max-[405px]:sr-only">Área do cliente</span>
          </a>
        </>
      }
    />
  )
}
