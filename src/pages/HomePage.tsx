import { Download, Play, Settings, Text, Users } from 'lucide-react'
import Button from '../components/Button.tsx'
import Logo from '../components/Logo.tsx'
import Screen from '../components/Screen.tsx'

interface Props {
  onStart: () => void
  onPlayers: () => void
  onWords: () => void
  onSettings: () => void
  showInstall: boolean
  onInstall: () => void
}

export default function HomePage({
  onStart,
  onPlayers,
  onWords,
  onSettings,
  showInstall,
  onInstall,
}: Props) {
  return (
    <Screen className="justify-between">
      <div className="flex flex-1 flex-col items-center justify-center gap-6 py-4 text-center">
        <Logo />
        <div>
          <h1 aria-label="Impostor" className="text-5xl font-black tracking-tight sm:text-6xl">
            Impos<span className="text-accent">tor</span>
          </h1>
          <p className="mt-3 text-lg text-fg-muted">Um celular. Uma palavra. Quem está blefando?</p>
        </div>
      </div>

      <nav aria-label="Menu principal" className="flex flex-col gap-3">
        <Button
          size="lg"
          variant="primary"
          fullWidth
          onClick={onStart}
          icon={<Play className="size-6 fill-current" aria-hidden="true" />}
        >
          Iniciar partida
        </Button>
        <div className="grid grid-cols-3 gap-3">
          <MenuTile icon={<Users className="size-6" aria-hidden="true" />} label="Jogadores" onClick={onPlayers} />
          <MenuTile icon={<Text className="size-6" aria-hidden="true" />} label="Palavras" onClick={onWords} />
          <MenuTile
            icon={<Settings className="size-6" aria-hidden="true" />}
            label="Ajustes"
            onClick={onSettings}
          />
        </div>
        {showInstall && (
          <Button
            variant="ghost"
            fullWidth
            onClick={onInstall}
            icon={<Download className="size-4" aria-hidden="true" />}
            className="text-sm text-fg-muted"
          >
            Adicionar à Tela de Início
          </Button>
        )}
      </nav>

      <footer className="mt-3 text-center text-xs text-fg-muted/70">
        Feito por{' '}
        <a
          href="https://github.com/mhlisboa"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-fg-muted underline-offset-2 transition hover:text-fg hover:underline"
        >
          @mhlisboa
        </a>
      </footer>
    </Screen>
  )
}

function MenuTile({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label === 'Ajustes' ? 'Configurações' : label}
      className="flex min-h-24 flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface text-sm font-semibold transition hover:border-accent/50 hover:bg-surface-2 active:scale-[0.97]"
    >
      <span className="text-accent">{icon}</span>
      {label}
    </button>
  )
}
