import { Check, Download, HelpCircle, Play, Settings, Share2, Text, Users } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button.tsx'
import Logo from '../components/Logo.tsx'
import Screen from '../components/Screen.tsx'
import { useI18n } from '../i18n/index.ts'
import type { Locale } from '../types/index.ts'
import { shareApp } from '../utils/share.ts'

interface Props {
  onStart: () => void
  onPlayers: () => void
  onWords: () => void
  onSettings: () => void
  onHowToPlay: () => void
  showInstall: boolean
  onInstall: () => void
}

export default function HomePage({
  onStart,
  onPlayers,
  onWords,
  onSettings,
  onHowToPlay,
  showInstall,
  onInstall,
}: Props) {
  const { locale, setLocale, t } = useI18n()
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

  return (
    <Screen className="justify-between">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onHowToPlay}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-2xl border border-border bg-surface px-3 text-sm font-medium text-fg-muted transition hover:border-accent/50 hover:text-fg"
        >
          <HelpCircle className="size-4 text-accent" aria-hidden="true" />
          {t.home.howToPlay}
        </button>

        <div
          role="group"
          aria-label={t.home.languageGroupAria}
          className="flex items-center rounded-2xl border border-border bg-surface p-1"
        >
          <LangButton active={locale === 'pt'} label="PT" onClick={() => setLocale('pt')} />
          <LangButton active={locale === 'en'} label="EN" onClick={() => setLocale('en')} />
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-4 py-2 text-center">
        <div className="scale-90 sm:scale-100">
          <Logo />
        </div>
        <div>
          <h1 aria-label="Impostor" className="text-5xl font-black tracking-tight sm:text-6xl">
            Impos<span className="text-accent">tor</span>
          </h1>
          <p className="mt-2 text-base text-fg-muted sm:text-lg">{t.home.subtitle}</p>
        </div>
      </div>

      <nav aria-label={locale === 'pt' ? 'Menu principal' : 'Main menu'} className="flex flex-col gap-3">
        <Button
          size="lg"
          variant="primary"
          fullWidth
          onClick={onStart}
          icon={<Play className="size-6 fill-current" aria-hidden="true" />}
        >
          {t.home.start}
        </Button>
        <div className="grid grid-cols-3 gap-3">
          <MenuTile
            icon={<Users className="size-6" aria-hidden="true" />}
            label={t.home.players}
            onClick={onPlayers}
          />
          <MenuTile
            icon={<Text className="size-6" aria-hidden="true" />}
            label={t.home.words}
            onClick={onWords}
          />
          <MenuTile
            icon={<Settings className="size-6" aria-hidden="true" />}
            label={t.home.settings}
            ariaLabel={t.home.settingsAria}
            onClick={onSettings}
          />
        </div>
        {showInstall ? (
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="ghost"
              fullWidth
              aria-label={t.home.installAria}
              onClick={onInstall}
              icon={<Download className="size-4" aria-hidden="true" />}
              className="text-sm text-fg-muted"
            >
              {t.home.install}
            </Button>
            <Button
              variant="ghost"
              fullWidth
              onClick={() => void handleShare()}
              icon={
                copied ? (
                  <Check className="size-4 text-success" aria-hidden="true" />
                ) : (
                  <Share2 className="size-4" aria-hidden="true" />
                )
              }
              className="text-sm text-fg-muted"
            >
              {copied ? t.share.copied : t.share.buttonShort}
            </Button>
          </div>
        ) : (
          <Button
            variant="ghost"
            fullWidth
            onClick={() => void handleShare()}
            icon={
              copied ? (
                <Check className="size-4 text-success" aria-hidden="true" />
              ) : (
                <Share2 className="size-4" aria-hidden="true" />
              )
            }
            className="text-sm text-fg-muted"
          >
            {copied ? t.share.copied : t.share.buttonFull}
          </Button>
        )}
      </nav>

      <footer className="mt-2 text-center text-xs text-fg-muted/70">
        {t.home.madeBy}{' '}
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

function LangButton({
  active,
  label,
  onClick,
}: {
  active: boolean
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-9 min-w-10 rounded-xl px-2.5 text-xs font-bold transition ${
        active ? 'bg-accent text-accent-fg' : 'text-fg-muted hover:text-fg'
      }`}
    >
      {label}
    </button>
  )
}

function MenuTile({
  icon,
  label,
  ariaLabel,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  ariaLabel?: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel ?? label}
      className="flex min-h-22 flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface text-sm font-semibold transition hover:border-accent/50 hover:bg-surface-2 active:scale-[0.97]"
    >
      <span className="text-accent">{icon}</span>
      {label}
    </button>
  )
}

export type { Locale }
