import { useCallback } from 'react'
import { useLocalStorage } from '../../hooks/useLocalStorage.ts'
import { STORAGE_KEYS } from '../../services/storage.ts'
import { detectLocale } from '../../i18n/index.ts'
import type { Preferences } from '../../types/index.ts'
import { NEW_OFFICIAL_CATEGORY_IDS_V4, OFFICIAL_CATEGORY_IDS, SEED_VERSION } from '../words/seed.ts'

function defaultPreferences(): Preferences {
  return {
    seedVersion: SEED_VERSION,
    impostorCount: 1,
    mode: 'none',
    categoryIds: OFFICIAL_CATEGORY_IDS.filter((id) => id !== 'cat-situacoes'),
    participantFavoriteIds: [],
    soundEnabled: true,
    locale: detectLocale(),
  }
}

function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((x) => typeof x === 'string')
}

function isPreferences(v: unknown): v is Preferences {
  if (typeof v !== 'object' || v === null) return false
  const p = v as Record<string, unknown>
  return (
    (p.seedVersion === undefined || typeof p.seedVersion === 'number') &&
    (p.soundEnabled === undefined || typeof p.soundEnabled === 'boolean') &&
    (p.locale === undefined || p.locale === 'pt' || p.locale === 'en') &&
    typeof p.impostorCount === 'number' &&
    (p.mode === 'none' || p.mode === 'hint' || p.mode === 'different') &&
    isStringArray(p.categoryIds) &&
    isStringArray(p.participantFavoriteIds)
  )
}

function migratePreferences(prefs: Preferences): Preferences {
  if ((prefs.seedVersion ?? 1) >= SEED_VERSION) return prefs
  const existing = new Set(prefs.categoryIds)
  const categoryIds = [
    ...prefs.categoryIds,
    ...NEW_OFFICIAL_CATEGORY_IDS_V4.filter((id) => !existing.has(id)),
  ]
  return { ...prefs, seedVersion: SEED_VERSION, categoryIds }
}

/** Preferências de jogo persistidas. O modo padrão inicial é provisório (decisão pendente no PROJECT.md). */
export function usePreferences() {
  const [preferences, setPreferences] = useLocalStorage<Preferences>(
    STORAGE_KEYS.preferences,
    defaultPreferences,
    isPreferences,
    migratePreferences,
  )
  const reset = useCallback(() => setPreferences(defaultPreferences()), [setPreferences])
  return { preferences, setPreferences, reset }
}
