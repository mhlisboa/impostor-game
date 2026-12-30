import { useCallback, useEffect } from 'react'
import { useLocalStorage } from '../../hooks/useLocalStorage.ts'
import { TRANSLATIONS } from '../../i18n/index.ts'
import { STORAGE_KEYS } from '../../services/storage.ts'
import type { Category, Locale, Word, WordBankData } from '../../types/index.ts'
import { MAX_NAME_LENGTH, MAX_TEXT_LENGTH, cleanText, textKey } from '../../utils/text.ts'
import { uid } from '../../utils/random.ts'
import { createInitialWordBank, localizeWordBank, migrateWordBank } from './seed.ts'

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null
}

function isOptionalString(v: unknown): boolean {
  return v === undefined || typeof v === 'string'
}

function isWordBank(v: unknown): v is WordBankData {
  if (!isObject(v) || !Array.isArray(v.categories) || !Array.isArray(v.words)) return false
  const catsOk = v.categories.every(
    (c) =>
      isObject(c) &&
      typeof c.id === 'string' &&
      typeof c.name === 'string' &&
      typeof c.enabled === 'boolean' &&
      typeof c.official === 'boolean',
  )
  const wordsOk = v.words.every(
    (w) =>
      isObject(w) &&
      typeof w.id === 'string' &&
      typeof w.text === 'string' &&
      typeof w.categoryId === 'string' &&
      isOptionalString(w.hint) &&
      isOptionalString(w.relatedText),
  )
  return catsOk && wordsOk
}

export interface WordInput {
  text: string
  categoryId: string
  hint?: string
  relatedText?: string
}

function normalizeOptional(value: string | undefined): string | undefined {
  const cleaned = cleanText(value ?? '')
  return cleaned === '' ? undefined : cleaned
}

/** Estado e operações do banco de palavras. Métodos de escrita retornam a mensagem de erro, ou `null`. */
export function useWordBank(locale: Locale = 'pt') {
  const [bank, setBank] = useLocalStorage<WordBankData>(
    STORAGE_KEYS.wordBank,
    () => createInitialWordBank(locale),
    isWordBank,
    (stored) => migrateWordBank(stored, locale),
  )

  useEffect(() => {
    if (bank.locale !== locale) {
      setBank((b) => localizeWordBank(b, locale))
    }
  }, [bank.locale, locale, setBank])

  const msgs = TRANSLATIONS[locale].words

  const toggleCategory = useCallback(
    (id: string) =>
      setBank((b) => ({
        ...b,
        categories: b.categories.map((c) => (c.id === id ? { ...c, enabled: !c.enabled } : c)),
      })),
    [setBank],
  )

  const addCategory = useCallback(
    (name: string): string | null => {
      const cleaned = cleanText(name)
      if (cleaned === '') return msgs.errCategoryEmpty
      if (cleaned.length > MAX_NAME_LENGTH * 2) return msgs.errCategoryTooLong
      if (bank.categories.some((c) => textKey(c.name) === textKey(cleaned))) {
        return msgs.errCategoryDuplicate
      }
      const category: Category = { id: uid('cat'), name: cleaned, enabled: true, official: false }
      setBank((b) => ({ ...b, categories: [...b.categories, category] }))
      return null
    },
    [bank.categories, msgs, setBank],
  )

  const deleteCategory = useCallback(
    (id: string) =>
      setBank((b) => ({
        categories: b.categories.filter((c) => c.id !== id || c.official),
        words: b.words.filter((w) => w.categoryId !== id || b.categories.find((c) => c.id === id)?.official),
      })),
    [setBank],
  )

  const validateWord = useCallback(
    (input: WordInput, ignoreId?: string): string | null => {
      const text = cleanText(input.text)
      if (text === '') return msgs.errWordEmpty
      if (text.length > MAX_TEXT_LENGTH) return msgs.errWordTooLong
      const dup = bank.words.some(
        (w) =>
          w.id !== ignoreId &&
          w.categoryId === input.categoryId &&
          textKey(w.text) === textKey(text),
      )
      return dup ? msgs.errWordDuplicate : null
    },
    [bank.words, msgs],
  )

  const addWord = useCallback(
    (input: WordInput): string | null => {
      const error = validateWord(input)
      if (error) return error
      const word: Word = {
        id: uid('w'),
        text: cleanText(input.text),
        categoryId: input.categoryId,
        hint: normalizeOptional(input.hint),
        relatedText: normalizeOptional(input.relatedText),
      }
      setBank((b) => ({ ...b, words: [...b.words, word] }))
      return null
    },
    [setBank, validateWord],
  )

  const updateWord = useCallback(
    (id: string, input: WordInput): string | null => {
      const error = validateWord(input, id)
      if (error) return error
      setBank((b) => ({
        ...b,
        words: b.words.map((w) =>
          w.id === id
            ? {
                ...w,
                text: cleanText(input.text),
                hint: normalizeOptional(input.hint),
                relatedText: normalizeOptional(input.relatedText),
              }
            : w,
        ),
      }))
      return null
    },
    [setBank, validateWord],
  )

  const deleteWord = useCallback(
    (id: string) => setBank((b) => ({ ...b, words: b.words.filter((w) => w.id !== id) })),
    [setBank],
  )

  const reset = useCallback(() => setBank(createInitialWordBank(locale)), [locale, setBank])

  return { bank, toggleCategory, addCategory, deleteCategory, addWord, updateWord, deleteWord, reset }
}
