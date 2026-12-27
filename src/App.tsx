import { useState, type ReactNode } from 'react'
import InstallDialog from './components/InstallDialog.tsx'
import type { GameSession } from './features/game/engine.ts'
import { usePreferences } from './features/game/usePreferences.ts'
import { usePlayers } from './features/players/usePlayers.ts'
import { useWordBank } from './features/words/useWordBank.ts'
import { useInstallPrompt } from './hooks/useInstallPrompt.ts'
import DistributionPage from './pages/DistributionPage.tsx'
import HomePage from './pages/HomePage.tsx'
import PlayersPage from './pages/PlayersPage.tsx'
import SettingsPage from './pages/SettingsPage.tsx'
import SetupPage from './pages/SetupPage.tsx'
import WordsPage from './pages/WordsPage.tsx'

type Screen = 'home' | 'players' | 'words' | 'settings' | 'setup' | 'game'

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  /** Sessão apenas em memória: nunca persistida (PROJECT.md §8). */
  const [session, setSession] = useState<GameSession | null>(null)
  const [installGuideOpen, setInstallGuideOpen] = useState(false)

  const install = useInstallPrompt()
  const playersApi = usePlayers()
  const wordBank = useWordBank()
  const { preferences, setPreferences, reset: resetPreferences } = usePreferences()
  const soundEnabled = preferences.soundEnabled ?? true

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
          showInstall={!install.isInstalled}
          onInstall={() => void handleInstall()}
        />
      )
  }

  return (
    <>
      {content}
      {installGuideOpen && (
        <InstallDialog isIos={install.isIos} onClose={() => setInstallGuideOpen(false)} />
      )}
    </>
  )
}
