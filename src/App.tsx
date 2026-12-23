import { useState } from 'react'
import type { GameSession } from './features/game/engine.ts'
import { usePreferences } from './features/game/usePreferences.ts'
import { usePlayers } from './features/players/usePlayers.ts'
import { useWordBank } from './features/words/useWordBank.ts'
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

  const playersApi = usePlayers()
  const wordBank = useWordBank()
  const { preferences, setPreferences, reset: resetPreferences } = usePreferences()

  const goHome = () => {
    setSession(null)
    setScreen('home')
  }
  const goSetup = () => {
    setSession(null)
    setScreen('setup')
  }

  switch (screen) {
    case 'players':
      return (
        <PlayersPage
          players={playersApi.players}
          onAdd={playersApi.addPlayer}
          onRename={playersApi.renamePlayer}
          onRemove={playersApi.removePlayer}
          onBack={goHome}
        />
      )
    case 'words':
      return <WordsPage api={wordBank} onBack={goHome} />
    case 'settings':
      return (
        <SettingsPage
          onResetWords={wordBank.reset}
          onResetPlayers={playersApi.reset}
          onResetPreferences={resetPreferences}
          onBack={goHome}
        />
      )
    case 'setup':
      return (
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
    case 'game':
      if (session) {
        return (
          <DistributionPage key={session.id} session={session} onBackToSetup={goSetup} onHome={goHome} />
        )
      }
      return null
    default:
      return (
        <HomePage
          onStart={goSetup}
          onPlayers={() => setScreen('players')}
          onWords={() => setScreen('words')}
          onSettings={() => setScreen('settings')}
        />
      )
  }
}
