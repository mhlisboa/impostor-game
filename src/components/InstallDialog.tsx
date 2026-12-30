import { Check, Share, Smartphone, SquarePlus } from 'lucide-react'
import { useEffect } from 'react'
import { useI18n } from '../i18n/index.ts'
import Button from './Button.tsx'

interface Props {
  isIos: boolean
  onClose: () => void
}

export default function InstallDialog({ isIos, onClose }: Props) {
  const { t } = useI18n()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const icons = [Share, SquarePlus, Check] as const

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
            {t.install.title}
          </h2>
        </div>

        {isIos ? (
          <>
            <p className="mt-3 text-sm text-fg-muted">{t.install.iosIntro}</p>
            <ol className="mt-4 flex flex-col gap-3 text-sm">
              {t.install.iosSteps.map((step, i) => {
                const Icon = icons[i] ?? Check
                return (
                  <li key={step.strong} className="flex items-center gap-3 rounded-2xl bg-surface-2 p-3">
                    <Icon className="size-5 shrink-0 text-accent" aria-hidden="true" />
                    <span>
                      {step.before}
                      <strong>{step.strong}</strong>
                      {step.after}
                    </span>
                  </li>
                )
              })}
            </ol>
            <p className="mt-3 text-xs text-fg-muted">{t.install.iosNote}</p>
          </>
        ) : (
          <>
            <p className="mt-3 text-sm text-fg-muted">{t.install.otherIntro}</p>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li className="rounded-2xl bg-surface-2 p-3">
                <strong className="block">{t.install.iosLabel}</strong>
                <span className="text-fg-muted">{t.install.iosShort}</span>
              </li>
              <li className="rounded-2xl bg-surface-2 p-3">
                <strong className="block">{t.install.androidLabel}</strong>
                <span className="text-fg-muted">{t.install.androidBody}</span>
              </li>
              <li className="rounded-2xl bg-surface-2 p-3">
                <strong className="block">{t.install.desktopLabel}</strong>
                <span className="text-fg-muted">{t.install.desktopBody}</span>
              </li>
            </ul>
          </>
        )}

        <div className="mt-5">
          <Button fullWidth variant="primary" onClick={onClose}>
            {t.common.gotIt}
          </Button>
        </div>
      </div>
    </div>
  )
}
