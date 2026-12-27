/** Duração do suspense (e do rufar de tambores) antes de revelar o impostor. */
export const REVEAL_SUSPENSE_MS = 2200

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext }

let sharedCtx: AudioContext | null = null
let noiseBuffer: AudioBuffer | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctor = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext
  if (!Ctor) return null
  if (!sharedCtx) sharedCtx = new Ctor()
  return sharedCtx
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer
  const length = Math.ceil(ctx.sampleRate * 1.5)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1
  }
  noiseBuffer = buffer
  return buffer
}

/**
 * Toca um rufar de caixa em crescendo seguido por impacto grave + prato na revelação.
 * Deve ser chamado diretamente dentro de um evento de toque/clique (exigência do Safari no iOS).
 * Retorna uma função para interromper o som caso o usuário saia da tela antes do fim.
 */
export function playRevealDrumroll(durationMs: number = REVEAL_SUSPENSE_MS): () => void {
  let ctx: AudioContext | null
  try {
    ctx = getAudioContext()
    if (!ctx) return () => {}
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {})
    }
  } catch {
    return () => {}
  }

  const audioCtx = ctx
  const durationSec = Math.max(0.5, durationMs / 1000)
  const t0 = audioCtx.currentTime + 0.02
  const tEnd = t0 + durationSec

  const master = audioCtx.createGain()
  master.gain.setValueAtTime(1, t0)

  const compressor = audioCtx.createDynamicsCompressor()
  compressor.threshold.setValueAtTime(-12, t0)
  compressor.knee.setValueAtTime(12, t0)
  compressor.ratio.setValueAtTime(6, t0)
  compressor.attack.setValueAtTime(0.005, t0)
  compressor.release.setValueAtTime(0.15, t0)

  master.connect(compressor)
  compressor.connect(audioCtx.destination)

  const noise = getNoiseBuffer(audioCtx)
  let stopped = false

  // Rufar de caixa em crescendo (de ~15 até ~22 batidas por segundo).
  const rollStop = tEnd - 0.05
  let t = t0
  let step = 0
  while (t < rollStop) {
    const progress = Math.min(1, (t - t0) / durationSec)
    const handFactor = step % 2 === 0 ? 1 : 0.78
    const jitter = (Math.random() - 0.5) * 0.008
    const hitTime = Math.max(t0, t + jitter)
    const volume = (0.1 * Math.pow(6.2, progress)) * handFactor * (0.9 + Math.random() * 0.2)

    // Corpo do tambor
    const bodyOsc = audioCtx.createOscillator()
    const bodyGain = audioCtx.createGain()
    bodyOsc.type = 'triangle'
    bodyOsc.frequency.setValueAtTime(195 + (step % 2 === 0 ? 8 : -8), hitTime)
    bodyOsc.frequency.exponentialRampToValueAtTime(115, hitTime + 0.05)
    bodyGain.gain.setValueAtTime(volume * 0.45, hitTime)
    bodyGain.gain.exponentialRampToValueAtTime(0.001, hitTime + 0.055)
    bodyOsc.connect(bodyGain)
    bodyGain.connect(master)
    bodyOsc.start(hitTime)
    bodyOsc.stop(hitTime + 0.06)

    // Esteira da caixa
    const snareSrc = audioCtx.createBufferSource()
    snareSrc.buffer = noise
    const snareFilter = audioCtx.createBiquadFilter()
    snareFilter.type = 'bandpass'
    snareFilter.frequency.setValueAtTime(2400 + progress * 500, hitTime)
    snareFilter.Q.setValueAtTime(0.9, hitTime)
    const snareGain = audioCtx.createGain()
    snareGain.gain.setValueAtTime(volume * 0.7, hitTime)
    snareGain.gain.exponentialRampToValueAtTime(0.001, hitTime + 0.055)
    snareSrc.connect(snareFilter)
    snareFilter.connect(snareGain)
    snareGain.connect(master)
    snareSrc.start(hitTime, Math.random() * 0.6, 0.065)

    const hitsPerSecond = 15 + progress * 7
    t += 1 / hitsPerSecond
    step += 1
  }

  // Impacto grave (tímpano/bumbo) no instante da revelação.
  const boomOsc = audioCtx.createOscillator()
  const boomGain = audioCtx.createGain()
  boomOsc.type = 'sine'
  boomOsc.frequency.setValueAtTime(135, tEnd)
  boomOsc.frequency.exponentialRampToValueAtTime(42, tEnd + 0.45)
  boomGain.gain.setValueAtTime(0.75, tEnd)
  boomGain.gain.exponentialRampToValueAtTime(0.001, tEnd + 0.55)
  boomOsc.connect(boomGain)
  boomGain.connect(master)
  boomOsc.start(tEnd)
  boomOsc.stop(tEnd + 0.6)

  // Prato (crash) com ruído filtrado + leve brilho metálico.
  const crashSrc = audioCtx.createBufferSource()
  crashSrc.buffer = noise
  const crashFilter = audioCtx.createBiquadFilter()
  crashFilter.type = 'highpass'
  crashFilter.frequency.setValueAtTime(3600, tEnd)
  const crashGain = audioCtx.createGain()
  crashGain.gain.setValueAtTime(0.42, tEnd)
  crashGain.gain.exponentialRampToValueAtTime(0.001, tEnd + 1.15)
  crashSrc.connect(crashFilter)
  crashFilter.connect(crashGain)
  crashGain.connect(master)
  crashSrc.start(tEnd, 0, 1.2)

  const shimmerFilter = audioCtx.createBiquadFilter()
  shimmerFilter.type = 'highpass'
  shimmerFilter.frequency.setValueAtTime(4500, tEnd)
  const shimmerGain = audioCtx.createGain()
  shimmerGain.gain.setValueAtTime(0.015, tEnd)
  shimmerGain.gain.exponentialRampToValueAtTime(0.0005, tEnd + 0.8)
  shimmerFilter.connect(shimmerGain)
  shimmerGain.connect(master)

  for (const freq of [1318, 1760, 2217]) {
    const osc = audioCtx.createOscillator()
    osc.type = 'square'
    osc.frequency.setValueAtTime(freq, tEnd)
    osc.connect(shimmerFilter)
    osc.start(tEnd)
    osc.stop(tEnd + 0.82)
  }

  const cleanupTimer = window.setTimeout(() => {
    if (stopped) return
    stopped = true
    master.disconnect()
    compressor.disconnect()
  }, (durationSec + 1.4) * 1000)

  return () => {
    if (stopped) return
    stopped = true
    window.clearTimeout(cleanupTimer)
    try {
      const now = audioCtx.currentTime
      master.gain.cancelScheduledValues(now)
      master.gain.setValueAtTime(master.gain.value, now)
      master.gain.linearRampToValueAtTime(0, now + 0.04)
      window.setTimeout(() => {
        master.disconnect()
        compressor.disconnect()
      }, 60)
    } catch {
      master.disconnect()
      compressor.disconnect()
    }
  }
}
