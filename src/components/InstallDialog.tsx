import { Check, Share, Smartphone, SquarePlus } from 'lucide-react'
import { useEffect } from 'react'
import Button from './Button.tsx'

interface Props {
  isIos: boolean
  onClose: () => void
}

export default function InstallDialog({ isIos, onClose }: Props) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85dvh] w-full max-w-sm animate-fade-up overflow-y-auto rounded-card border border-border bg-surface p-5"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
            <Smartphone className="size-5" aria-hidden="true" />
          </div>
          <h2 id="install-title" className="text-lg font-bold">
            Adicionar à Tela de Início
          </h2>
        </div>

        {isIos ? (
          <>
            <p className="mt-3 text-sm text-fg-muted">
              No iPhone, adicione pelo menu do Safari em 3 toques:
            </p>
            <ol className="mt-4 flex flex-col gap-3 text-sm">
              <li className="flex items-center gap-3 rounded-2xl bg-surface-2 p-3">
                <Share className="size-5 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  1. Toque no botão <strong>Compartilhar</strong> na barra inferior do Safari.
                </span>
              </li>
              <li className="flex items-center gap-3 rounded-2xl bg-surface-2 p-3">
                <SquarePlus className="size-5 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  2. Role as opções e toque em <strong>Adicionar à Tela de Início</strong>.
                </span>
              </li>
              <li className="flex items-center gap-3 rounded-2xl bg-surface-2 p-3">
                <Check className="size-5 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  3. Toque em <strong>Adicionar</strong> no canto superior direito.
                </span>
              </li>
            </ol>
            <p className="mt-3 text-xs text-fg-muted">
              Se estiver usando outro navegador no iPhone, abra este link no Safari ou use o menu
              Compartilhar.
            </p>
          </>
        ) : (
          <>
            <p className="mt-3 text-sm text-fg-muted">
              Instale para abrir em tela cheia e jogar mesmo sem internet:
            </p>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li className="rounded-2xl bg-surface-2 p-3">
                <strong className="block">iPhone / iPad (Safari)</strong>
                <span className="text-fg-muted">
                  Toque em <strong>Compartilhar</strong> → <strong>Adicionar à Tela de Início</strong>{' '}
                  → <strong>Adicionar</strong>.
                </span>
              </li>
              <li className="rounded-2xl bg-surface-2 p-3">
                <strong className="block">Android (Chrome)</strong>
                <span className="text-fg-muted">
                  Toque no menu <strong>⋮</strong> e escolha <strong>Instalar app</strong> ou{' '}
                  <strong>Adicionar à tela inicial</strong>.
                </span>
              </li>
              <li className="rounded-2xl bg-surface-2 p-3">
                <strong className="block">Computador (Chrome / Edge / Safari)</strong>
                <span className="text-fg-muted">
                  No Chrome ou Edge, clique no ícone de instalação na barra de endereços. No Safari
                  (Mac), vá em <strong>Arquivo → Adicionar ao Dock</strong>.
                </span>
              </li>
            </ul>
          </>
        )}

        <div className="mt-5">
          <Button fullWidth variant="primary" onClick={onClose}>
            Entendi
          </Button>
        </div>
      </div>
    </div>
  )
}
