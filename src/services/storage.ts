/** Acesso ao LocalStorage com tolerância a falhas (modo privado, cota, JSON inválido). */

export function readJson(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key)
    return raw === null ? undefined : (JSON.parse(raw) as unknown)
  } catch {
    return undefined
  }
}

export function writeJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Armazenamento indisponível: o app continua funcionando sem persistir.
  }
}

export const STORAGE_KEYS = {
  players: 'impostor:players:v1',
  wordBank: 'impostor:wordbank:v1',
  preferences: 'impostor:prefs:v1',
} as const
