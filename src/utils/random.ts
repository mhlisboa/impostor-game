/** Inteiro uniforme em [0, max) usando crypto, sem viés de módulo. */
export function randomInt(max: number): number {
  if (max <= 0) throw new Error('max deve ser positivo')
  const buf = new Uint32Array(1)
  const limit = Math.floor(0x100000000 / max) * max
  let x: number
  do {
    crypto.getRandomValues(buf)
    x = buf[0] ?? 0
  } while (x >= limit)
  return x % max
}

/** Fisher-Yates; retorna uma nova lista. */
export function shuffle<T>(items: readonly T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[a[i], a[j]] = [a[j] as T, a[i] as T]
  }
  return a
}

export function pickRandom<T>(items: readonly T[]): T | undefined {
  if (items.length === 0) return undefined
  return items[randomInt(items.length)]
}

let counter = 0
export function uid(prefix = 'id'): string {
  counter += 1
  return `${prefix}-${Date.now().toString(36)}-${randomInt(0xffffff).toString(36)}-${counter}`
}
