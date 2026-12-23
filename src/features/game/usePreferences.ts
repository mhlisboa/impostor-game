import { useCallback } from 'react'
import { useLocalStorage } from '../../hooks/useLocalStorage.ts'
import { STORAGE_KEYS } from '../../services/storage.ts'
import type { Preferences } from '../../types/index.ts'
import { OFFICIAL_CATEGORY_IDS } from '../words/seed.ts'

function defaultPreferences(): Preferences {
  return {
    impostorCount: 1,
    mode: 'none',
    categoryIds: [...OFFICIAL_CATEGORY_IDS],
    participantFavoriteIds: [],
  }
}

function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((x) => typeof x === 'string')
}

function isPreferences(v: unknown): v is Preferences {
  if (typeof v !== 'object' || v === null) return false
  const p = v as Record<string, unknown>
  return (
    typeof p.impostorCount === 'number' &&
    (p.mode === 'none' || p.mode === 'hint' || p.mode === 'different') &&
    isStringArray(p.categoryIds) &&
    isStringArray(p.participantFavoriteIds)
  )
}

/** Preferências de jogo persistidas. O modo padrão inicial é provisório (decisão pendente no PROJECT.md). */
export function usePreferences() {
  const [preferences, setPreferences] = useLocalStorage<Preferences>(
    STORAGE_KEYS.preferences,
    defaultPreferences,
    isPreferences,
  )
  const reset = useCallback(() => setPreferences(defaultPreferences()), [setPreferences])
  return { preferences, setPreferences, reset }
}
