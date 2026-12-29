import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement
    const next = getComputedStyle(root).colorScheme === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try {
      localStorage.setItem('jeffnts:theme', next)
    } catch {
      // A escolha continua ativa nesta página.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="grid size-[37px] shrink-0 place-items-center rounded-[11px] border bg-page text-ink hover:text-accent sm:size-[43px]"
    >
      <Sun size={19} aria-hidden="true" className="dark:hidden" />
      <Moon size={19} aria-hidden="true" className="hidden dark:block" />
      <span className="sr-only dark:hidden">Ativar tema escuro</span>
      <span className="hidden dark:sr-only dark:block">Ativar tema claro</span>
    </button>
  )
}
