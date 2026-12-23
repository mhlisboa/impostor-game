import type { ImpostorMode, Participant, Word, WordBankData } from '../../types/index.ts'
import { pickRandom, shuffle, uid } from '../../utils/random.ts'

/**
 * Lógica pura da partida, independente de interface.
 * O mínimo de participantes não está definido no PROJECT.md; aplica-se apenas a regra
 * "impostores <= jogadores - 1", que exige ao menos 2 participantes.
 */
export const MIN_PARTICIPANTS = 2

export interface SetupInput {
  participants: readonly Participant[]
  impostorCount: number
  mode: ImpostorMode
  categoryIds: readonly string[]
}

/** O que a pessoa vê ao revelar. */
export type Reveal =
  | { kind: 'word'; text: string }
  | { kind: 'impostor'; hint?: string }

export interface Assignment {
  participantId: string
  isImpostor: boolean
  reveal: Reveal
}

export interface GameSession {
  id: string
  /** Ordem de distribuição. `assignments[i]` pertence a `participants[i]`. */
  participants: Participant[]
  assignments: Assignment[]
  mode: ImpostorMode
  impostorCount: number
  categoryNames: string[]
  /** Palavra secreta e relacionada ficam apenas na sessão em memória. */
  secretWord: Word
}

export type CreateResult =
  | { ok: true; session: GameSession }
  | { ok: false; errors: string[] }

export function maxImpostors(participantCount: number): number {
  return Math.max(1, participantCount - 1)
}

/** Palavras elegíveis para a modalidade nas categorias escolhidas (e ativas). */
export function eligibleWords(
  bank: WordBankData,
  categoryIds: readonly string[],
  mode: ImpostorMode,
): Word[] {
  const active = new Set(
    bank.categories.filter((c) => c.enabled && categoryIds.includes(c.id)).map((c) => c.id),
  )
  return bank.words.filter((w) => {
    if (!active.has(w.categoryId)) return false
    if (mode === 'hint') return Boolean(w.hint)
    if (mode === 'different') return Boolean(w.relatedText)
    return true
  })
}

export function validateSetup(input: SetupInput, bank: WordBankData): string[] {
  const errors: string[] = []
  const n = input.participants.length

  if (n < MIN_PARTICIPANTS) {
    errors.push(`Adicione ao menos ${MIN_PARTICIPANTS} participantes.`)
  }
  const names = new Set(input.participants.map((p) => p.name.trim().toLocaleLowerCase('pt-BR')))
  if (names.size !== n) errors.push('Há participantes com nomes repetidos.')

  if (input.impostorCount < 1) {
    errors.push('É necessário ao menos 1 impostor.')
  } else if (n >= MIN_PARTICIPANTS && input.impostorCount > n - 1) {
    errors.push('Os impostores devem ser no máximo o número de jogadores menos um.')
  }

  const activeSelected = bank.categories.filter((c) => c.enabled && input.categoryIds.includes(c.id))
  if (activeSelected.length === 0) {
    errors.push('Selecione ao menos uma categoria ativa.')
  } else if (eligibleWords(bank, input.categoryIds, input.mode).length === 0) {
    if (input.mode === 'hint') {
      errors.push(
        'Nenhuma palavra das categorias escolhidas tem dica. Cadastre dicas em Palavras ou escolha outra modalidade.',
      )
    } else if (input.mode === 'different') {
      errors.push(
        'Nenhuma palavra das categorias escolhidas tem palavra relacionada. Cadastre-as em Palavras ou escolha outra modalidade.',
      )
    } else {
      errors.push('As categorias escolhidas não possuem palavras.')
    }
  }
  return errors
}

/** Sorteia palavra e impostores e associa um papel a cada participante, respeitando a ordem. */
export function createSession(input: SetupInput, bank: WordBankData): CreateResult {
  const errors = validateSetup(input, bank)
  if (errors.length > 0) return { ok: false, errors }

  const word = pickRandom(eligibleWords(bank, input.categoryIds, input.mode))
  if (!word) return { ok: false, errors: ['Não foi possível sortear uma palavra.'] }

  const participants = [...input.participants]
  const impostorIndexes = new Set(
    shuffle(participants.map((_, i) => i)).slice(0, input.impostorCount),
  )

  const assignments: Assignment[] = participants.map((p, i) => {
    const isImpostor = impostorIndexes.has(i)
    let reveal: Reveal
    if (!isImpostor) {
      reveal = { kind: 'word', text: word.text }
    } else if (input.mode === 'hint') {
      reveal = { kind: 'impostor', hint: word.hint }
    } else if (input.mode === 'different') {
      // Nesta modalidade o impostor recebe outra palavra, sem saber que é o impostor.
      reveal = { kind: 'word', text: word.relatedText ?? word.text }
    } else {
      reveal = { kind: 'impostor' }
    }
    return { participantId: p.id, isImpostor, reveal }
  })

  const categoryNames = bank.categories
    .filter((c) => c.enabled && input.categoryIds.includes(c.id))
    .map((c) => c.name)

  return {
    ok: true,
    session: {
      id: uid('game'),
      participants,
      assignments,
      mode: input.mode,
      impostorCount: input.impostorCount,
      categoryNames,
      secretWord: word,
    },
  }
}
