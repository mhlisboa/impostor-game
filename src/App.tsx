import { useEffect, useState, type ReactNode } from 'react'
import HowToPlayDialog from './components/HowToPlayDialog.tsx'
import InstallDialog from './components/InstallDialog.tsx'
import type { GameSession } from './features/game/engine.ts'
import { usePreferences } from './features/game/usePreferences.ts'
import { usePlayers } from './features/players/usePlayers.ts'
import { useWordBank } from './features/words/useWordBank.ts'
import { useInstallPrompt } from './hooks/useInstallPrompt.ts'
import { detectLocale, I18nProvider } from './i18n/index.ts'
import DistributionPage from './pages/DistributionPage.tsx'
import HomePage from './pages/HomePage.tsx'
import PlayersPage from './pages/PlayersPage.tsx'
import SettingsPage from './pages/SettingsPage.tsx'
import SetupPage from './pages/SetupPage.tsx'
import WordsPage from './pages/WordsPage.tsx'
import type { Locale } from './types/index.ts'

type Screen = 'home' | 'players' | 'words' | 'settings' | 'setup' | 'game'

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  /** Sessão apenas em memória: nunca persistida (PROJECT.md §8). */
  const [session, setSession] = useState<GameSession | null>(null)
  const [installGuideOpen, setInstallGuideOpen] = useState(false)
  const [howToPlayOpen, setHowToPlayOpen] = useState(false)

  const install = useInstallPrompt()
  const { preferences, setPreferences, reset: resetPreferences } = usePreferences()
  const locale: Locale = preferences.locale ?? detectLocale()
  const setLocale = (next: Locale) => setPreferences((p) => ({ ...p, locale: next }))
  const soundEnabled = preferences.soundEnabled ?? true

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
    document.title =
      locale === 'pt'
        ? 'Impostor — Jogo de festa para jogar com 1 celular'
        : 'Impostor — Pass & play party game for 1 phone'
  }, [locale])

  const playersApi = usePlayers(locale)
  const wordBank = useWordBank(locale)

  const goHome = () => {
    setSession(null)
    setScreen('home')
  }
  const goSetup = () => {
    setSession(null)
    setScreen('setup')
  }

  async function handleInstall() {
    const result = await install.triggerInstall()
    if (result === 'guide') setInstallGuideOpen(true)
  }

  let content: ReactNode
  switch (screen) {
    case 'players':
      content = (
        <PlayersPage
          players={playersApi.players}
          onAdd={playersApi.addPlayer}
          onRename={playersApi.renamePlayer}
          onRemove={playersApi.removePlayer}
          onBack={goHome}
        />
      )
      break
    case 'words':
      content = <WordsPage api={wordBank} onBack={goHome} />
      break
    case 'settings':
      content = (
        <SettingsPage
          isInstalled={install.isInstalled}
          onInstall={() => void handleInstall()}
          onHowToPlay={() => setHowToPlayOpen(true)}
          soundEnabled={soundEnabled}
          onToggleSound={() =>
            setPreferences((p) => ({ ...p, soundEnabled: !(p.soundEnabled ?? true) }))
          }
          onResetWords={wordBank.reset}
          onResetPlayers={playersApi.reset}
          onResetPreferences={resetPreferences}
          onBack={goHome}
        />
      )
      break
    case 'setup':
      content = (
        <SetupPage
          players={playersApi.players}
          bank={wordBank.bank}
          preferences={preferences}
          onPreferencesChange={setPreferences}
          onStart={(s) => {
            setSession(s)
            setScreen('game')
          }}
          onBack={goHome}
        />
      )
      break
    case 'game':
      content = session ? (
        <DistributionPage
          key={session.id}
          session={session}
          soundEnabled={soundEnabled}
          onBackToSetup={goSetup}
          onHome={goHome}
        />
      ) : null
      break
    default:
      content = (
        <HomePage
          onStart={goSetup}
          onPlayers={() => setScreen('players')}
          onWords={() => setScreen('words')}
          onSettings={() => setScreen('settings')}
          onHowToPlay={() => setHowToPlayOpen(true)}
          showInstall={!install.isInstalled}
          onInstall={() => void handleInstall()}
        />
      )
  }

  return (
    <I18nProvider locale={locale} setLocale={setLocale}>
      {content}
      {howToPlayOpen && <HowToPlayDialog onClose={() => setHowToPlayOpen(false)} />}
      {installGuideOpen && (
        <InstallDialog isIos={install.isIos} onClose={() => setInstallGuideOpen(false)} />
      )}
    </I18nProvider>
  )
}
