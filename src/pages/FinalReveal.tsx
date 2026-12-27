import { Home, RotateCcw, VenetianMask } from 'lucide-react'
import { useEffect, useState } from 'react'
import Button from '../components/Button.tsx'
import Screen from '../components/Screen.tsx'
import type { GameSession } from '../features/game/engine.ts'
import { REVEAL_SUSPENSE_MS } from '../utils/sound.ts'

interface Props {
  session: GameSession
  onNewGame: () => void
  onHome: () => void
}

/** Final da distribuição: suspense animado seguido da revelação dos impostores e da(s) palavra(s). */
export default function FinalReveal({ session, onNewGame, onHome }: Props) {
  const [stage, setStage] = useState<'suspense' | 'shown'>('suspense')

  useEffect(() => {
    const t = window.setTimeout(() => setStage('shown'), REVEAL_SUSPENSE_MS)
    return () => window.clearTimeout(t)
  }, [])

  if (stage === 'suspense') {
    return (
      <Screen className="items-center justify-center gap-8 text-center">
        <VenetianMask className="size-28 animate-suspense text-accent" aria-hidden="true" />
        <p role="status" className="text-2xl font-bold">
          {session.impostorCount === 1 ? 'Revelando o impostor…' : 'Revelando os impostores…'}
        </p>
      </Screen>
    )
  }

  const impostors = session.participants.filter((_, i) => session.assignments[i]?.isImpostor)
  const word = session.secretWord

  return (
    <Screen className="justify-between gap-6">
      <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
        <p className="animate-rise text-sm font-semibold tracking-wide text-fg-muted uppercase">
          {impostors.length === 1 ? 'O impostor era' : 'Os impostores eram'}
        </p>

        <ul className="flex w-full flex-col gap-3">
          {impostors.map((p, i) => (
            <li
              key={p.id}
              style={{ animationDelay: `${i * 250}ms` }}
              className="animate-pop rounded-card border border-accent bg-accent/15 px-4 py-6 shadow-xl shadow-accent/30"
            >
              <VenetianMask className="mx-auto mb-2 size-10 text-accent" aria-hidden="true" />
              <p className="text-4xl font-black wrap-anywhere">{p.name}</p>
            </li>
          ))}
        </ul>

        <div
          style={{ animationDelay: `${600 + impostors.length * 250}ms` }}
          className="w-full animate-rise rounded-card border border-border bg-surface p-5 text-left"
        >
          <p className="text-xs text-fg-muted uppercase">A palavra era</p>
          <p className="mt-1 text-2xl font-bold wrap-anywhere">{word.text}</p>

          <div className="mt-4 border-t border-border pt-4">
            <p className="text-xs text-fg-muted uppercase">
              {impostors.length === 1 ? 'O impostor recebeu' : 'Os impostores receberam'}
            </p>
            {session.mode === 'none' && <p className="mt-1 text-lg">Nenhuma palavra</p>}
            {session.mode === 'hint' && (
              <p className="mt-1 text-lg wrap-anywhere">
                Dica: <strong>{word.hint}</strong>
              </p>
            )}
            {session.mode === 'different' && (
              <p className="mt-1 text-lg wrap-anywhere">
                Palavra diferente: <strong>{word.relatedText}</strong>
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Button
          fullWidth
          variant="primary"
          size="lg"
          icon={<RotateCcw className="size-6" aria-hidden="true" />}
          onClick={onNewGame}
        >
          Nova partida
        </Button>
        <Button fullWidth variant="ghost" icon={<Home className="size-5" aria-hidden="true" />} onClick={onHome}>
          Voltar ao início
        </Button>
      </div>
    </Screen>
  )
}
