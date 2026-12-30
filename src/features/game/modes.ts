import { TRANSLATIONS } from '../../i18n/index.ts'
import type { ImpostorMode, Locale } from '../../types/index.ts'

export interface ModeInfo {
  id: ImpostorMode
  label: string
  description: string
}

const MODE_IDS: readonly ImpostorMode[] = ['none', 'hint', 'different']

export function getModes(locale: Locale = 'pt'): readonly ModeInfo[] {
  const modes = TRANSLATIONS[locale].modes
  return MODE_IDS.map((id) => ({ id, label: modes[id].label, description: modes[id].description }))
}

export function modeLabel(mode: ImpostorMode, locale: Locale = 'pt'): string {
  return TRANSLATIONS[locale].modes[mode].label
}
