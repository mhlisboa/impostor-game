import { HelpCircle, MessageCircle, SlidersHorizontal, Smartphone, VenetianMask } from 'lucide-react'
import { useEffect } from 'react'
import { getModes } from '../features/game/modes.ts'
import { useI18n } from '../i18n/index.ts'
import Button from './Button.tsx'

interface Props {
  onClose: () => void
}

const STEP_ICONS = [SlidersHorizontal, Smartphone, MessageCircle, VenetianMask] as const

export default function HowToPlayDialog({ onClose }: Props) {
  const { locale, t } = useI18n()
  const modes = getModes(locale)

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
      aria-labelledby="how-to-play-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85dvh] w-full max-w-sm animate-fade-up overflow-y-auto rounded-card border border-border bg-surface p-5"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
            <HelpCircle className="size-5" aria-hidden="true" />
          </div>
          <h2 id="how-to-play-title" className="text-lg font-bold">
            {t.howToPlay.title}
          </h2>
        </div>

        <p className="mt-3 text-sm text-fg-muted">{t.howToPlay.intro}</p>

        <ol className="mt-4 flex flex-col gap-2.5 text-sm">
          {t.howToPlay.steps.map((step, i) => {
            const Icon = STEP_ICONS[i] ?? VenetianMask
            return (
              <li key={step.title} className="flex items-start gap-3 rounded-2xl bg-surface-2 p-3">
                <Icon className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <strong className="block">{step.title}</strong>
                  <span className="text-fg-muted">{step.body}</span>
                </div>
              </li>
            )
          })}
        </ol>

        <div className="mt-4">
          <h3 className="text-xs font-semibold tracking-wide text-fg-muted uppercase">
            {t.howToPlay.modesTitle}
          </h3>
          <ul className="mt-2 flex flex-col gap-2 text-sm">
            {modes.map((m) => (
              <li key={m.id} className="rounded-xl border border-border bg-bg/60 px-3 py-2">
                <strong className="block">{m.label}</strong>
                <span className="text-xs text-fg-muted">{m.description}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <Button fullWidth variant="primary" onClick={onClose}>
            {t.common.gotIt}
          </Button>
        </div>
      </div>
    </div>
  )
}
