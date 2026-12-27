/** Duração do suspense antes de revelar o impostor (sincronizada com a batida do prato em ~1,06 s). */
export const REVEAL_SUSPENSE_MS = 1100

const REVEAL_SOUND_SRC = '/sounds/reveal-drumroll.mp3'

let sharedAudio: HTMLAudioElement | null = null
let preloaded = false

function getAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null
  if (!sharedAudio) {
    sharedAudio = new Audio(REVEAL_SOUND_SRC)
    sharedAudio.preload = 'auto'
  }
  return sharedAudio
}

/** Pré-carrega o áudio da revelação para eliminar latência ao tocar no botão. */
export function preloadRevealSound(): void {
  try {
    const audio = getAudio()
    if (!audio || preloaded) return
    preloaded = true
    audio.load()
  } catch {
    // Áudio indisponível: o app continua funcionando em silêncio.
  }
}

/**
 * Toca o som de tambores de suspense na revelação do impostor.
 * Deve ser chamado diretamente dentro de um evento de toque/clique (exigência do Safari no iOS).
 * Retorna uma função para interromper o áudio caso o usuário saia da tela antes do fim.
 */
export function playRevealDrumroll(): () => void {
  let audio: HTMLAudioElement | null
  try {
    audio = getAudio()
    if (!audio) return () => {}
    audio.pause()
    audio.currentTime = 0
    void audio.play().catch(() => {})
  } catch {
    return () => {}
  }

  return () => {
    try {
      audio.pause()
      audio.currentTime = 0
    } catch {
      // Ignora erro ao pausar se o elemento já tiver sido descartado.
    }
  }
}
