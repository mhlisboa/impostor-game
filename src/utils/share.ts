/** Compartilha o link do jogo via folha nativa do celular, ou copia para a área de transferência. */
export async function shareApp(): Promise<'shared' | 'copied' | 'cancelled' | 'failed'> {
  if (typeof window === 'undefined') return 'failed'
  const url = window.location.origin
  const title = 'Impostor'
  const text = 'Bora jogar Impostor! Só precisa de 1 celular na roda:'

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url })
      return 'shared'
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return 'cancelled'
      }
    }
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url)
      return 'copied'
    }
  } catch {
    // Sem permissão de área de transferência.
  }

  return 'failed'
}
