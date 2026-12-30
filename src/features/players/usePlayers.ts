import { useCallback } from 'react'
import { useLocalStorage } from '../../hooks/useLocalStorage.ts'
import { TRANSLATIONS } from '../../i18n/index.ts'
import { STORAGE_KEYS } from '../../services/storage.ts'
import type { Locale, Participant, Player } from '../../types/index.ts'
import { MAX_NAME_LENGTH, cleanText, textKey } from '../../utils/text.ts'
import { uid } from '../../utils/random.ts'

function isPlayers(v: unknown): v is Player[] {
  return (
    Array.isArray(v) &&
    v.every(
      (p) =>
        typeof p === 'object' &&
        p !== null &&
        typeof (p as Player).id === 'string' &&
        typeof (p as Player).name === 'string',
    )
  )
}

/** Valida um nome contra uma lista de nomes existentes. Retorna a mensagem de erro, ou `null`. */
export function validatePlayerName(
  name: string,
  existing: readonly string[],
  locale: Locale = 'pt',
): string | null {
  const msgs = TRANSLATIONS[locale].players
  const cleaned = cleanText(name)
  if (cleaned === '') return msgs.errEmpty
  if (cleaned.length > MAX_NAME_LENGTH) return msgs.errTooLong(MAX_NAME_LENGTH)
  const key = textKey(cleaned)
  if (existing.some((n) => textKey(n) === key)) return msgs.errDuplicate
  return null
}

export function participantFromPlayer(player: Player): Participant {
  return { id: uid('p'), name: player.name, favoriteId: player.id }
}

/** Jogadores favoritos persistidos. */
export function usePlayers(locale: Locale = 'pt') {
  const [players, setPlayers] = useLocalStorage<Player[]>(STORAGE_KEYS.players, () => [], isPlayers)

  const addPlayer = useCallback(
    (name: string): string | null => {
      const error = validatePlayerName(name, players.map((p) => p.name), locale)
      if (error) return error
      setPlayers((list) => [...list, { id: uid('pl'), name: cleanText(name) }])
      return null
    },
    [locale, players, setPlayers],
  )

  const renamePlayer = useCallback(
    (id: string, name: string): string | null => {
      const error = validatePlayerName(
        name,
        players.filter((p) => p.id !== id).map((p) => p.name),
        locale,
      )
      if (error) return error
      setPlayers((list) => list.map((p) => (p.id === id ? { ...p, name: cleanText(name) } : p)))
      return null
    },
    [locale, players, setPlayers],
  )

  const removePlayer = useCallback(
    (id: string) => setPlayers((list) => list.filter((p) => p.id !== id)),
    [setPlayers],
  )

  const reset = useCallback(() => setPlayers([]), [setPlayers])

  return { players, addPlayer, renamePlayer, removePlayer, reset }
}
