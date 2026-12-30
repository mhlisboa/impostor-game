import { ArrowRight, Eye, EyeOff, Home, PartyPopper, Play, Smartphone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button.tsx'
import FinalReveal from './FinalReveal.tsx'
import Screen from '../components/Screen.tsx'
import type { GameSession } from '../features/game/engine.ts'
import { modeLabel } from '../features/game/modes.ts'
import { useI18n } from '../i18n/index.ts'
import { playRevealDrumroll, preloadRevealSound } from '../utils/sound.ts'

interface Props {
  session: GameSession
  soundEnabled: boolean
  onBackToSetup: () => void
  onHome: () => void
}

type Phase =
  | { step: 'ready' }
  | { step: 'handoff'; index: number }
  | { step: 'reveal'; index: number }
  | { step: 'done' }
  | { step: 'final' }

/**
 * Fluxo de distribuição. Regras de privacidade:
 * - a informação secreta só é renderizada na fase `reveal` e apenas do participante atual;
 * - a tela de passagem (`handoff`) mostra apenas o nome de quem vai receber;
 * - se o app perder o foco durante a revelação, a informação é ocultada.
 */
export default function DistributionPage({ session, soundEnabled, onBackToSetup, onHome }: Props) {
  const { locale, t } = useI18n()
  const [phase, setPhase] = useState<Phase>({ step: 'ready' })
  const stopSoundRef = useRef<(() => void) | null>(null)
  const total = session.participants.length

  useEffect(() => {
    return () => {
      stopSoundRef.current?.()
      stopSoundRef.current = null
    }
  }, [])

  useEffect(() => {
    if (phase.step === 'done' && soundEnabled) {
      preloadRevealSound()
    }
  }, [phase.step, soundEnabled])

  const handleBackToSetup = () => {
    stopSoundRef.current?.()
    stopSoundRef.current = null
    onBackToSetup()
  }

  const handleHome = () => {
    stopSoundRef.current?.()
    stopSoundRef.current = null
    onHome()
  }

  useEffect(() => {
    if (phase.step !== 'reveal') return
    const index = phase.index
    const hide = () => setPhase({ step: 'handoff', index })
    const onVisibility = () => {
      if (document.hidden) hide()
    }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('blur', hide)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('blur', hide)
    }
  }, [phase])

  if (phase.step === 'ready') {
    return (
      <Screen className="justify-between">
        <div className="flex flex-1 flex-col items-center justify-center gap-4 py-4 text-center">
          <div className="flex size-16 items-center justify-center rounded-3xl bg-success/15 text-success">
            <Smartphone className="size-8" aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-black">{t.distribution.readyTitle}</h1>
          <p className="max-w-xs text-fg-muted">{t.distribution.readyDescription}</p>
          <dl className="grid w-full grid-cols-2 gap-3 text-left">
            <Stat label={t.distribution.statParticipants} value={String(total)} />
            <Stat label={t.distribution.statImpostors} value={String(session.impostorCount)} />
            <Stat label={t.distribution.statMode} value={modeLabel(session.mode, locale)} />
            <Stat label={t.distribution.statCategories} value={session.categoryNames.join(', ')} />
          </dl>
        </div>
        <div className="flex flex-col gap-3">
          <Button
            size="lg"
            variant="primary"
            fullWidth
            icon={<Play className="size-6 fill-current" aria-hidden="true" />}
            onClick={() => setPhase({ step: 'handoff', index: 0 })}
          >
            {t.distribution.startDistribution}
          </Button>
          <Button fullWidth variant="ghost" onClick={handleBackToSetup}>
            {t.distribution.backToSetup}
          </Button>
        </div>
      </Screen>
    )
  }

  if (phase.step === 'handoff') {
    const person = session.participants[phase.index]
    return (
      <Screen className="items-center justify-between text-center" key={`handoff-${phase.index}`}>
        <p className="text-sm font-semibold tracking-wide text-fg-muted uppercase">
          {t.distribution.playerOf(phase.index + 1, total)}
        </p>
        <div className="flex flex-col items-center gap-4">
          <p className="text-fg-muted">{t.distribution.passPhoneTo}</p>
          <h1 className="text-5xl font-black wrap-anywhere text-accent">{person?.name}</h1>
          <p className="max-w-xs text-fg-muted">{t.distribution.onlyLook(person?.name ?? '')}</p>
        </div>
        <RevealButton
          label={t.distribution.revealButton}
          onReveal={() => setPhase({ step: 'reveal', index: phase.index })}
        />
      </Screen>
    )
  }

  if (phase.step === 'reveal') {
    const person = session.participants[phase.index]
    const assignment = session.assignments[phase.index]
    const isLast = phase.index === total - 1
    return (
      <Screen className="items-center justify-between text-center" key={`reveal-${phase.index}`}>
        <p className="text-sm font-semibold tracking-wide text-fg-muted uppercase">{person?.name}</p>
        <div className="w-full rounded-card border border-accent/40 bg-surface p-6">
          {assignment?.reveal.kind === 'word' && (
            <>
              <p className="text-fg-muted">{t.distribution.yourWordIs}</p>
              <p className="mt-3 text-4xl font-black wrap-anywhere">{assignment.reveal.text}</p>
            </>
          )}
          {assignment?.reveal.kind === 'impostor' && (
            <>
              <p className="text-fg-muted">{t.distribution.youAreThe}</p>
              <p className="mt-3 text-4xl font-black text-accent">{t.distribution.impostorWord}</p>
              {assignment.reveal.hint && (
                <p className="mt-5 border-t border-border pt-4">
                  <span className="block text-sm text-fg-muted">{t.distribution.yourHint}</span>
                  <span className="mt-1 block text-xl font-semibold wrap-anywhere">
                    {assignment.reveal.hint}
                  </span>
                </p>
              )}
            </>
          )}
        </div>
        <Button
          size="lg"
          variant="primary"
          fullWidth
          icon={<EyeOff className="size-6" aria-hidden="true" />}
          onClick={() =>
            setPhase(isLast ? { step: 'done' } : { step: 'handoff', index: phase.index + 1 })
          }
        >
          {isLast ? t.distribution.hideAndFinish : t.distribution.hideAndPass}
        </Button>
      </Screen>
    )
  }

  if (phase.step === 'final') {
    return <FinalReveal key="final" session={session} onNewGame={handleBackToSetup} onHome={handleHome} />
  }

  return (
    <Screen className="justify-between">
      <div className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
        <div className="flex size-20 items-center justify-center rounded-3xl bg-accent/15 text-accent">
          <PartyPopper className="size-10" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-black">{t.distribution.doneTitle}</h1>
        <p className="max-w-xs text-fg-muted">{t.distribution.doneDescription}</p>
      </div>
      <div className="flex flex-col gap-3">
        <Button
          fullWidth
          variant="primary"
          size="lg"
          onClick={() => {
            if (soundEnabled) {
              stopSoundRef.current?.()
              stopSoundRef.current = playRevealDrumroll()
            }
            setPhase({ step: 'final' })
          }}
          icon={<Eye className="size-6" aria-hidden="true" />}
        >
          {t.distribution.revealImpostor(session.impostorCount)}
        </Button>
        <Button
          fullWidth
          variant="ghost"
          onClick={handleHome}
          icon={<Home className="size-5" aria-hidden="true" />}
        >
          {t.distribution.endAndHome}
        </Button>
      </div>
    </Screen>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-3">
      <dt className="text-xs text-fg-muted uppercase">{label}</dt>
      <dd className="mt-1 text-sm font-semibold wrap-anywhere">{value}</dd>
    </div>
  )
}

/** Botão com breve atraso, evitando que um toque duplo revele a informação ao próximo jogador sem querer. */
function RevealButton({ label, onReveal }: { label: string; onReveal: () => void }) {
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    const t = window.setTimeout(() => setArmed(true), 700)
    return () => window.clearTimeout(t)
  }, [])
  return (
    <Button
      size="lg"
      variant="primary"
      fullWidth
      disabled={!armed}
      onClick={onReveal}
      icon={armed ? <Eye className="size-6" aria-hidden="true" /> : <ArrowRight className="size-6" aria-hidden="true" />}
    >
      {label}
    </Button>
  )
}
