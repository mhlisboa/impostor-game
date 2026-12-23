import { useEffect, useState } from 'react'
import { readJson, writeJson } from '../services/storage.ts'

/**
 * Estado React persistido no LocalStorage.
 * Dados inválidos ou ausentes são substituídos por `initial()`.
 */
export function useLocalStorage<T>(
  key: string,
  initial: () => T,
  isValid: (value: unknown) => value is T,
  /** Opcional: atualiza dados salvos por versões anteriores do app. */
  migrate?: (value: T) => T,
) {
  const [value, setValue] = useState<T>(() => {
    const stored = readJson(key)
    if (stored !== undefined && isValid(stored)) return migrate ? migrate(stored) : stored
    return initial()
  })

  useEffect(() => {
    writeJson(key, value)
  }, [key, value])

  return [value, setValue] as const
}
