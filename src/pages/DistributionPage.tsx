import { ArrowRight, Eye, EyeOff, Home, PartyPopper, Play, Smartphone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button.tsx'
import FinalReveal from './FinalReveal.tsx'
import Screen from '../components/Screen.tsx'
import type { GameSession } from '../features/game/engine.ts'
import { modeLabel } from '../features/game/modes.ts'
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
          <h1 className="text-3xl font-black">Partida pronta!</h1>
          <p className="max-w-xs text-fg-muted">
            Os papéis foram sorteados. O celular passará por todos, um de cada vez, na ordem definida.
          </p>
          <dl className="grid w-full grid-cols-2 gap-3 text-left">
            <Stat label="Participantes" value={String(total)} />
            <Stat label="Impostores" value={String(session.impostorCount)} />
            <Stat label="Modalidade" value={modeLabel(session.mode)} />
            <Stat label="Categorias" value={session.categoryNames.join(', ')} />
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
            Iniciar distribuição
          </Button>
          <Button fullWidth variant="ghost" onClick={onBackToSetup}>
            Voltar à configuração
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
          Jogador {phase.index + 1} de {total}
        </p>
        <div className="flex flex-col items-center gap-4">
          <p className="text-fg-muted">Passe o celular para</p>
          <h1 className="text-5xl font-black wrap-anywhere text-accent">{person?.name}</h1>
          <p className="max-w-xs text-fg-muted">
            Só {person?.name} deve olhar a tela. Quando estiver com o celular, toque para revelar.
          </p>
        </div>
        <RevealButton onReveal={() => setPhase({ step: 'reveal', index: phase.index })} />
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
              <p className="text-fg-muted">Sua palavra é</p>
              <p className="mt-3 text-4xl font-black wrap-anywhere">{assignment.reveal.text}</p>
            </>
          )}
          {assignment?.reveal.kind === 'impostor' && (
            <>
              <p className="text-fg-muted">Você é o</p>
              <p className="mt-3 text-4xl font-black text-accent">IMPOSTOR</p>
              {assignment.reveal.hint && (
                <p className="mt-5 border-t border-border pt-4">
                  <span className="block text-sm text-fg-muted">Sua dica</span>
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
          {isLast ? 'Ocultar e concluir' : 'Ocultar e passar o celular'}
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
        <h1 className="text-3xl font-black">Todos já receberam!</h1>
        <p className="max-w-xs text-fg-muted">
          Todos os participantes já viram suas informações. A discussão pode começar.
        </p>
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
          {session.impostorCount === 1 ? 'Revelar o impostor' : 'Revelar os impostores'}
        </Button>
        <Button fullWidth variant="ghost" onClick={handleHome} icon={<Home className="size-5" aria-hidden="true" />}>
          Encerrar e voltar ao início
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
function RevealButton({ onReveal }: { onReveal: () => void }) {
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
      Revelar minha informação
    </Button>
  )
}
