import { Check, Download, Share2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button.tsx'
import ConfirmDialog from '../components/ConfirmDialog.tsx'
import Screen from '../components/Screen.tsx'
import ScreenHeader from '../components/ScreenHeader.tsx'
import Section from '../components/Section.tsx'
import { shareApp } from '../utils/share.ts'

interface Props {
  isInstalled: boolean
  onInstall: () => void
  soundEnabled: boolean
  onToggleSound: () => void
  onResetWords: () => void
  onResetPlayers: () => void
  onResetPreferences: () => void
  onBack: () => void
}

type Action = 'words' | 'players' | 'prefs'

const COPY: Record<Action, { title: string; message: string; label: string }> = {
  words: {
    title: 'Restaurar banco de palavras?',
    message:
      'Todas as palavras e categorias personalizadas serão removidas e o banco inicial será restaurado.',
    label: 'Restaurar',
  },
  players: {
    title: 'Apagar jogadores salvos?',
    message: 'Todos os jogadores favoritos serão excluídos deste aparelho.',
    label: 'Apagar',
  },
  prefs: {
    title: 'Restaurar preferências?',
    message: 'As escolhas de partida (impostores, modalidade, categorias e participantes) voltarão ao padrão.',
    label: 'Restaurar',
  },
}

export default function SettingsPage({
  isInstalled,
  onInstall,
  soundEnabled,
  onToggleSound,
  onResetWords,
  onResetPlayers,
  onResetPreferences,
  onBack,
}: Props) {
  const [pending, setPending] = useState<Action | null>(null)
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  async function handleShare() {
    const result = await shareApp()
    if (result === 'copied') {
      setCopied(true)
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setCopied(false), 2000)
    }
  }

  function confirm() {
    if (pending === 'words') onResetWords()
    if (pending === 'players') onResetPlayers()
    if (pending === 'prefs') onResetPreferences()
    setPending(null)
  }

  return (
    <Screen>
      <ScreenHeader title="Configurações" onBack={onBack} />

      <Section title="Aplicativo">
        <div className="flex flex-col gap-3">
          {isInstalled ? (
            <p className="rounded-2xl border border-border bg-surface p-4 text-fg-muted">
              Instalado na Tela de Início — pronto para uso offline.
            </p>
          ) : (
            <Button
              fullWidth
              icon={<Download className="size-5" aria-hidden="true" />}
              onClick={onInstall}
            >
              Adicionar à Tela de Início
            </Button>
          )}
          <Button
            fullWidth
            icon={
              copied ? (
                <Check className="size-5 text-success" aria-hidden="true" />
              ) : (
                <Share2 className="size-5" aria-hidden="true" />
              )
            }
            onClick={() => void handleShare()}
          >
            {copied ? 'Link copiado!' : 'Compartilhar jogo'}
          </Button>
        </div>
      </Section>

      <Section title="Som">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3">
          <div className="min-w-0">
            <p className="font-semibold">Som na revelação</p>
            <p className="text-sm text-fg-muted">
              Tambores de suspense ao revelar o impostor (áudio via ElevenLabs)
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={soundEnabled}
            aria-label={`Som na revelação ${soundEnabled ? 'ativado' : 'desativado'}`}
            onClick={onToggleSound}
            className="flex h-11 w-14 shrink-0 items-center justify-center"
          >
            <span
              className={`relative block h-7 w-12 rounded-full transition ${soundEnabled ? 'bg-accent' : 'bg-border'}`}
            >
              <span
                className={`absolute top-1 left-1 size-5 rounded-full bg-white transition-transform ${soundEnabled ? 'translate-x-5' : ''}`}
              />
            </span>
          </button>
        </div>
      </Section>

      <Section
        title="Dados salvos"
        description="Tudo fica armazenado apenas neste aparelho, sem conta e sem servidor."
      >
        <div className="flex flex-col gap-3">
          <Button variant="danger" fullWidth onClick={() => setPending('words')}>
            Restaurar banco de palavras
          </Button>
          <Button variant="danger" fullWidth onClick={() => setPending('players')}>
            Apagar jogadores salvos
          </Button>
          <Button variant="danger" fullWidth onClick={() => setPending('prefs')}>
            Restaurar preferências de partida
          </Button>
        </div>
      </Section>

      <Section title="Aparência">
        <p className="rounded-2xl border border-border bg-surface p-4 text-fg-muted">
          Tema escuro (padrão). Outras opções serão avaliadas futuramente.
        </p>
      </Section>

      {pending && (
        <ConfirmDialog
          title={COPY[pending].title}
          message={COPY[pending].message}
          confirmLabel={COPY[pending].label}
          onCancel={() => setPending(null)}
          onConfirm={confirm}
        />
      )}
    </Screen>
  )
}
