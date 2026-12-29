// Adaptado de https://ui.aceternity.com/components/resizable-navbar
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Menu, X } from 'lucide-react'

type NavbarProps = {
  brand: ReactNode
  actions: ReactNode
  items: readonly (readonly [string, string])[]
}

export function Navbar({ brand, actions, items }: NavbarProps) {
  const [compact, setCompact] = useState(false)
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function update() {
      setCompact(window.scrollY > 100)
    }
    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    const desktop = matchMedia('(min-width: 1081px)')
    function resetMenu() {
      setOpen(false)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    document.addEventListener('pointerdown', dismiss)
    desktop.addEventListener('change', resetMenu)
    return () => {
      window.removeEventListener('scroll', update)
      document.removeEventListener('pointerdown', dismiss)
      desktop.removeEventListener('change', resetMenu)
    }
  }, [])

  return (
    <header
      ref={header}
      className={`sticky inset-x-0 top-0 z-40 flex h-[68px] items-center text-[15px] sm:h-[84px] ${compact ? 'pointer-events-none' : 'border-b bg-page'}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <div className={`bar pointer-events-auto relative mx-auto w-[94%] gap-2 rounded-full sm:w-[96%] motion-safe:transition-all motion-safe:duration-300 ${compact
        ? 'min-h-[54px] max-w-[1060px] translate-y-1 border bg-page/90 px-2 shadow-[0_8px_32px_#1219331c] backdrop-blur-xl sm:min-h-[64px] sm:px-4'
        : 'max-w-[1200px]'}`}>
        {brand}
        <div className="ml-auto flex items-center gap-2 lg:order-3 lg:ml-0">{actions}</div>
        <button
          ref={toggle}
          id="menu"
          className="grid size-8 shrink-0 place-items-center rounded-full text-ink lg:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-controls="nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="nav"
          aria-label="Navegação principal"
          className={`lg:flex lg:items-center lg:text-sm ${open
            ? 'max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:mt-2 max-lg:grid max-lg:max-h-[65dvh] max-lg:overflow-auto max-lg:rounded-2xl max-lg:border max-lg:bg-page max-lg:p-3 max-lg:shadow-xl motion-safe:animate-open'
            : 'hidden'}`}
        >
          {items.map(([id, label]) => (
            <a
              key={id}
              href={'#' + id}
              className="group relative rounded-full px-3 py-2.5 whitespace-nowrap"
              onClick={() => setOpen(false)}
            >
              <span className="absolute inset-0 scale-90 rounded-full bg-accent/10 opacity-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition" />
              <span className="relative">{label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
