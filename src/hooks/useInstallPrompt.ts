import { useCallback, useEffect, useState } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

function detectInstalled(): boolean {
  if (typeof window === 'undefined') return false
  const nav = window.navigator as Navigator & { standalone?: boolean }
  return window.matchMedia('(display-mode: standalone)').matches || Boolean(nav.standalone)
}

function detectIos(): boolean {
  if (typeof window === 'undefined') return false
  const ua = window.navigator.userAgent
  return (
    /iphone|ipad|ipod/i.test(ua) ||
    ((window.navigator.platform === 'MacIntel' || /macintosh/i.test(ua)) &&
      window.navigator.maxTouchPoints > 1)
  )
}

/** Controla o atalho de instalação do PWA (prompt nativo quando suportado, ou guia manual). */
export function useInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState<boolean>(detectInstalled)
  const [isIos] = useState<boolean>(detectIos)

  useEffect(() => {
    const media = window.matchMedia('(display-mode: standalone)')

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
    }

    const handleInstalled = () => {
      setIsInstalled(true)
      setDeferredPrompt(null)
    }

    const handleDisplayModeChange = (e: MediaQueryListEvent) => {
      setIsInstalled(e.matches || Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone))
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    window.addEventListener('appinstalled', handleInstalled)
    media.addEventListener('change', handleDisplayModeChange)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
      window.removeEventListener('appinstalled', handleInstalled)
      media.removeEventListener('change', handleDisplayModeChange)
    }
  }, [])

  const triggerInstall = useCallback(async (): Promise<'prompted' | 'guide'> => {
    if (!deferredPrompt) return 'guide'
    await deferredPrompt.prompt()
    await deferredPrompt.userChoice
    setDeferredPrompt(null)
    return 'prompted'
  }, [deferredPrompt])

  return {
    isInstalled,
    isIos,
    canPromptNatively: deferredPrompt !== null,
    triggerInstall,
  }
}
