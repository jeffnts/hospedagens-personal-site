import { client, website } from '@/config'
import Brand from '@/components/Brand'

export function Footer() {
  return (
    <footer className="wrap bar text-[15px] max-md:flex-wrap max-md:py-[25px] max-sm:flex-col max-sm:items-start max-sm:gap-4 [&_a:first-child]:mr-auto">
      <Brand />
      <a href={website}>Site institucional ↗</a>
      <a href={client}>Área do cliente ↗</a>
    </footer>
  )
}
