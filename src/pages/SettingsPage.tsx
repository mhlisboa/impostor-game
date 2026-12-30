import { Check, Download, HelpCircle, Share2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button.tsx'
import ConfirmDialog from '../components/ConfirmDialog.tsx'
import Screen from '../components/Screen.tsx'
import ScreenHeader from '../components/ScreenHeader.tsx'
import Section from '../components/Section.tsx'
import { useI18n } from '../i18n/index.ts'
import { shareApp } from '../utils/share.ts'

interface Props {
  isInstalled: boolean
  onInstall: () => void
  onHowToPlay: () => void
  soundEnabled: boolean
  onToggleSound: () => void
  onResetWords: () => void
  onResetPlayers: () => void
  onResetPreferences: () => void
  onBack: () => void
}

type Action = 'words' | 'players' | 'prefs'

export default function SettingsPage({
  isInstalled,
  onInstall,
  onHowToPlay,
  soundEnabled,
  onToggleSound,
  onResetWords,
  onResetPlayers,
  onResetPreferences,
  onBack,
}: Props) {
  const { locale, setLocale, t } = useI18n()
  const [pending, setPending] = useState<Action | null>(null)
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  async function handleShare() {
    const result = await shareApp(locale)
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

  const copy: Record<Action, { title: string; message: string; label: string }> = {
    words: {
      title: t.settings.resetWordsTitle,
      message: t.settings.resetWordsMessage,
      label: t.common.restore,
    },
    players: {
      title: t.settings.resetPlayersTitle,
      message: t.settings.resetPlayersMessage,
      label: t.settings.wipeButton,
    },
    prefs: {
      title: t.settings.resetPrefsTitle,
      message: t.settings.resetPrefsMessage,
      label: t.common.restore,
    },
  }

  return (
    <Screen>
      <ScreenHeader title={t.settings.title} onBack={onBack} />

      <Section title={t.settings.languageSection} description={t.settings.languageLabel}>
        <div role="group" aria-label={t.settings.languageSection} className="grid grid-cols-2 gap-2">
          <button
            type="button"
            aria-pressed={locale === 'pt'}
            onClick={() => setLocale('pt')}
            className={`min-h-12 rounded-2xl border px-4 text-sm font-semibold transition ${
              locale === 'pt'
                ? 'border-accent bg-accent/15 text-fg'
                : 'border-border bg-surface text-fg-muted hover:text-fg'
            }`}
          >
            {t.settings.portuguese}
          </button>
          <button
            type="button"
            aria-pressed={locale === 'en'}
            onClick={() => setLocale('en')}
            className={`min-h-12 rounded-2xl border px-4 text-sm font-semibold transition ${
              locale === 'en'
                ? 'border-accent bg-accent/15 text-fg'
                : 'border-border bg-surface text-fg-muted hover:text-fg'
            }`}
          >
            {t.settings.english}
          </button>
        </div>
      </Section>

      <Section title={t.settings.appSection}>
        <div className="flex flex-col gap-3">
          {isInstalled ? (
            <p className="rounded-2xl border border-border bg-surface p-4 text-fg-muted">
              {t.settings.installedNotice}
            </p>
          ) : (
            <Button
              fullWidth
              icon={<Download className="size-5" aria-hidden="true" />}
              onClick={onInstall}
            >
              {t.settings.installButton}
            </Button>
          )}
          <Button
            fullWidth
            icon={<HelpCircle className="size-5" aria-hidden="true" />}
            onClick={onHowToPlay}
          >
            {t.settings.howToPlayButton}
          </Button>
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
            {copied ? t.share.copied : t.settings.shareButton}
          </Button>
        </div>
      </Section>

      <Section title={t.settings.soundSection}>
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3">
          <div className="min-w-0">
            <p className="font-semibold">{t.settings.soundTitle}</p>
            <p className="text-sm text-fg-muted">{t.settings.soundDescription}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={soundEnabled}
            aria-label={t.settings.soundAria(soundEnabled)}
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

      <Section title={t.settings.dataSection} description={t.settings.dataDescription}>
        <div className="flex flex-col gap-3">
          <Button variant="danger" fullWidth onClick={() => setPending('words')}>
            {t.settings.resetWords}
          </Button>
          <Button variant="danger" fullWidth onClick={() => setPending('players')}>
            {t.settings.resetPlayers}
          </Button>
          <Button variant="danger" fullWidth onClick={() => setPending('prefs')}>
            {t.settings.resetPrefs}
          </Button>
        </div>
      </Section>

      <Section title={t.settings.appearanceSection}>
        <p className="rounded-2xl border border-border bg-surface p-4 text-fg-muted">
          {t.settings.appearanceText}
        </p>
      </Section>

      {pending && (
        <ConfirmDialog
          title={copy[pending].title}
          message={copy[pending].message}
          confirmLabel={copy[pending].label}
          onCancel={() => setPending(null)}
          onConfirm={confirm}
        />
      )}
    </Screen>
  )
}
