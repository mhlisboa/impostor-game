import type { ImpostorMode } from '../../types/index.ts'

export interface ModeInfo {
  id: ImpostorMode
  label: string
  description: string
}

export const MODES: readonly ModeInfo[] = [
  { id: 'none', label: 'Sem palavra', description: 'O impostor não recebe a palavra secreta.' },
  {
    id: 'hint',
    label: 'Com dica',
    description: 'O impostor recebe uma dica relacionada à palavra secreta.',
  },
  {
    id: 'different',
    label: 'Palavra diferente',
    description: 'O impostor recebe outra palavra, relacionada à dos demais.',
  },
]

export function modeLabel(mode: ImpostorMode): string {
  return MODES.find((m) => m.id === mode)?.label ?? mode
}
