import { useHydrated } from '@/hooks/useHydrated'
import { useState } from 'react'
import { Cookie } from 'lucide-react'

const consentKey = 'jeffnts:cookie-preference:v1'

export function CookiePreferences() {
  // A preferência é local. O HTML inicial deve ser igual em todos os navegadores.
  const hydrated = useHydrated()
  const [open, setOpen] = useState(() => {
    try {
      const choice = localStorage.getItem(consentKey)
      return choice !== 'accepted' && choice !== 'essential'
    } catch {
      // O navegador pode bloquear o armazenamento local.
    }
    return true
  })

  function choose(choice: 'accepted' | 'essential') {
    try {
      localStorage.setItem(consentKey, choice)
    } catch {
      // A escolha vale apenas para a página aberta.
    }
    setOpen(false)
  }

  return (
    <dialog
      open={hydrated && open}
      data-nosnippet=""
      className="fixed inset-x-0 top-auto bottom-0 z-5 m-0 max-h-[65dvh] w-full overflow-auto border-t bg-page pt-4 pb-[calc(16px+env(safe-area-inset-bottom))] text-[14px] text-copy shadow-[0_-5px_24px_#08113014] md:pt-6 md:pb-[calc(24px+env(safe-area-inset-bottom))] md:text-base motion-safe:open:animate-slide"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-info"
    >
      <div className="wrap flex flex-col gap-3.5 md:flex-row md:items-center md:gap-[22px]">
        <Cookie className="hidden flex-none text-action md:block" size={30} aria-hidden="true" />
        <p id="cookie-info">
          <strong id="cookie-title">Uso de cookies</strong> — Guardamos apenas sua preferência
          neste navegador. Não usamos cookies de análise ou publicidade.
        </p>
        <div className="flex flex-none flex-wrap gap-2.5 [&_button]:h-[46px] [&_button]:whitespace-nowrap max-md:[&_button]:flex-1 max-md:[&_button]:px-1.5 max-md:[&_button]:text-[14px] md:[&_button]:px-[18px] md:[&_button]:text-[15px]">
          <button className="btn secondary" onClick={() => choose('essential')}>
            Só necessários
          </button>
          <button className="btn" onClick={() => choose('accepted')}>
            Concordar e fechar
          </button>
        </div>
      </div>
    </dialog>
  )
}
