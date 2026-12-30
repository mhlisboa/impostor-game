export type Locale = 'pt' | 'en'

/** Jogador favorito salvo localmente. */
export interface Player {
  id: string
  name: string
}

/** Participante de uma partida (favorito ou temporário). */
export interface Participant {
  id: string
  name: string
  /** Presente apenas quando o participante vem dos favoritos. */
  favoriteId?: string
}

export interface Category {
  id: string
  name: string
  enabled: boolean
  /** Categorias oficiais vêm do banco inicial e não podem ser excluídas. */
  official: boolean
}

/**
 * Entrada do banco de palavras. Dados essenciais: texto e categoria.
 * `hint` e `relatedText` são opcionais e só são exigidos pelas modalidades
 * "com dica" e "palavra diferente", respectivamente.
 */
export interface Word {
  id: string
  text: string
  categoryId: string
  hint?: string
  relatedText?: string
}

export interface WordBankData {
  /** Versão do banco inicial já aplicada (usada para migrar dados salvos). */
  seedVersion?: number
  /** Idioma atualmente aplicado às categorias e palavras oficiais. */
  locale?: Locale
  categories: Category[]
  words: Word[]
}

export type ImpostorMode = 'none' | 'hint' | 'different'

export interface Preferences {
  /** Versão do banco inicial já aplicada às categorias selecionadas por padrão. */
  seedVersion?: number
  impostorCount: number
  mode: ImpostorMode
  categoryIds: string[]
  /** Favoritos selecionados para a próxima partida, na ordem escolhida. */
  participantFavoriteIds: string[]
  /** Reproduz som de tambores de suspense na revelação do impostor. */
  soundEnabled?: boolean
  /** Idioma selecionado pelo usuário. */
  locale?: Locale
}
