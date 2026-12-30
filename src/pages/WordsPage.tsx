import { ChevronDown, ChevronUp, Lightbulb, Link2, Pencil, Plus, Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import AddForm from '../components/AddForm.tsx'
import Button from '../components/Button.tsx'
import ConfirmDialog from '../components/ConfirmDialog.tsx'
import Screen from '../components/Screen.tsx'
import ScreenHeader from '../components/ScreenHeader.tsx'
import type { useWordBank, WordInput } from '../features/words/useWordBank.ts'
import { useI18n } from '../i18n/index.ts'
import type { Category, Word } from '../types/index.ts'
import { MAX_TEXT_LENGTH } from '../utils/text.ts'

type WordBankApi = ReturnType<typeof useWordBank>

interface Props {
  api: WordBankApi
  onBack: () => void
}

type Pending = { type: 'category'; category: Category } | { type: 'word'; word: Word }

export default function WordsPage({ api, onBack }: Props) {
  const { t } = useI18n()
  const { bank } = api
  const [openId, setOpenId] = useState<string | null>(null)
  const [pending, setPending] = useState<Pending | null>(null)

  return (
    <Screen>
      <ScreenHeader title={t.words.title} onBack={onBack} />
      <p className="mb-4 text-sm text-fg-muted">{t.words.description}</p>

      <AddForm
        placeholder={t.words.newCategoryPlaceholder}
        buttonLabel={t.words.createCategory}
        maxLength={48}
        onSubmit={api.addCategory}
      />

      <ul className="mt-6 flex flex-col gap-3">
        {bank.categories.map((cat) => {
          const words = bank.words.filter((w) => w.categoryId === cat.id)
          const open = openId === cat.id
          return (
            <li key={cat.id} className="rounded-2xl border border-border bg-surface">
              <div className="flex items-center gap-2 p-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={cat.enabled}
                  aria-label={t.words.categoryAria(cat.name, cat.enabled)}
                  onClick={() => api.toggleCategory(cat.id)}
                  className="flex h-11 w-14 shrink-0 items-center justify-center"
                >
                  <span
                    className={`relative block h-7 w-12 rounded-full transition ${cat.enabled ? 'bg-accent' : 'bg-border'}`}
                  >
                    <span
                      className={`absolute top-1 left-1 size-5 rounded-full bg-white transition-transform ${cat.enabled ? 'translate-x-5' : ''}`}
                    />
                  </span>
                </button>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : cat.id)}
                  className="flex min-h-11 min-w-0 flex-1 items-center gap-2 text-left"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{cat.name}</span>
                    <span className="block text-sm text-fg-muted">
                      {t.words.wordCount(words.length)}
                      {!cat.official && t.words.customTag}
                    </span>
                  </span>
                  {open ? (
                    <ChevronUp className="size-5 text-fg-muted" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="size-5 text-fg-muted" aria-hidden="true" />
                  )}
                </button>
              </div>

              {open && (
                <div className="border-t border-border p-3">
                  <WordList
                    words={words}
                    categoryId={cat.id}
                    api={api}
                    onDelete={(word) => setPending({ type: 'word', word })}
                  />
                  {!cat.official && (
                    <Button
                      variant="danger"
                      fullWidth
                      className="mt-4"
                      icon={<Trash2 className="size-5" aria-hidden="true" />}
                      onClick={() => setPending({ type: 'category', category: cat })}
                    >
                      {t.words.deleteCategory}
                    </Button>
                  )}
                </div>
              )}
            </li>
          )
        })}
      </ul>

      {pending?.type === 'word' && (
        <ConfirmDialog
          title={t.words.deleteWordTitle}
          message={t.words.deleteWordMessage(pending.word.text)}
          confirmLabel={t.common.delete}
          onCancel={() => setPending(null)}
          onConfirm={() => {
            api.deleteWord(pending.word.id)
            setPending(null)
          }}
        />
      )}
      {pending?.type === 'category' && (
        <ConfirmDialog
          title={t.words.deleteCategoryTitle}
          message={t.words.deleteCategoryMessage(pending.category.name)}
          confirmLabel={t.common.delete}
          onCancel={() => setPending(null)}
          onConfirm={() => {
            api.deleteCategory(pending.category.id)
            setPending(null)
            setOpenId(null)
          }}
        />
      )}
    </Screen>
  )
}

function WordList({
  words,
  categoryId,
  api,
  onDelete,
}: {
  words: Word[]
  categoryId: string
  api: WordBankApi
  onDelete: (word: Word) => void
}) {
  const { t } = useI18n()
  const [editingId, setEditingId] = useState<string | 'new' | null>(null)

  return (
    <div>
      <ul className="flex flex-col gap-2">
        {words.length === 0 && editingId !== 'new' && (
          <li className="text-sm text-fg-muted">{t.words.emptyCategory}</li>
        )}
        {words.map((w) =>
          editingId === w.id ? (
            <li key={w.id}>
              <WordForm
                initial={w}
                categoryId={categoryId}
                submitLabel={t.common.save}
                onSubmit={(input) => {
                  const err = api.updateWord(w.id, input)
                  if (err === null) setEditingId(null)
                  return err
                }}
                onCancel={() => setEditingId(null)}
              />
            </li>
          ) : (
            <li key={w.id} className="flex items-start gap-1 rounded-xl bg-surface-2 py-1 pr-1 pl-3">
              <div className="min-w-0 flex-1 py-2">
                <p className="font-medium wrap-break-word">{w.text}</p>
                {w.hint && (
                  <p className="mt-0.5 flex items-start gap-1.5 text-xs text-fg-muted">
                    <Lightbulb className="mt-0.5 size-3.5 shrink-0" aria-label={t.words.hintAria} />
                    <span className="wrap-break-word">{w.hint}</span>
                  </p>
                )}
                {w.relatedText && (
                  <p className="mt-0.5 flex items-start gap-1.5 text-xs text-fg-muted">
                    <Link2 className="mt-0.5 size-3.5 shrink-0" aria-label={t.words.relatedAria} />
                    <span className="wrap-break-word">{w.relatedText}</span>
                  </p>
                )}
              </div>
              <button
                type="button"
                aria-label={t.words.editWordAria(w.text)}
                onClick={() => setEditingId(w.id)}
                className="flex size-11 shrink-0 items-center justify-center rounded-xl text-fg-muted hover:bg-border hover:text-fg"
              >
                <Pencil className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={t.words.deleteWordAria(w.text)}
                onClick={() => onDelete(w)}
                className="flex size-11 shrink-0 items-center justify-center rounded-xl text-fg-muted hover:bg-border hover:text-fg"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
            </li>
          ),
        )}
      </ul>

      <div className="mt-3">
        {editingId === 'new' ? (
          <WordForm
            categoryId={categoryId}
            submitLabel={t.common.add}
            onSubmit={(input) => {
              const err = api.addWord(input)
              if (err === null) setEditingId(null)
              return err
            }}
            onCancel={() => setEditingId(null)}
          />
        ) : (
          <Button
            fullWidth
            icon={<Plus className="size-5" aria-hidden="true" />}
            onClick={() => setEditingId('new')}
          >
            {t.words.addWord}
          </Button>
        )}
      </div>
    </div>
  )
}

function WordForm({
  initial,
  categoryId,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial?: Word
  categoryId: string
  submitLabel: string
  onSubmit: (input: WordInput) => string | null
  onCancel: () => void
}) {
  const { t } = useI18n()
  const [text, setText] = useState(initial?.text ?? '')
  const [hint, setHint] = useState(initial?.hint ?? '')
  const [related, setRelated] = useState(initial?.relatedText ?? '')
  const [error, setError] = useState<string | null>(null)

  function submit(e: FormEvent) {
    e.preventDefault()
    setError(onSubmit({ text, categoryId, hint, relatedText: related }))
  }

  const field =
    'min-h-11 w-full rounded-xl border border-border bg-bg px-3 text-base placeholder:text-fg-muted/70'

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-2 rounded-xl border border-accent/50 p-3">
      <input
        autoFocus
        value={text}
        maxLength={MAX_TEXT_LENGTH}
        onChange={(e) => {
          setText(e.target.value)
          setError(null)
        }}
        placeholder={t.words.wordPlaceholder}
        aria-label={t.words.wordPlaceholder}
        className={field}
      />
      <input
        value={hint}
        maxLength={MAX_TEXT_LENGTH * 2}
        onChange={(e) => setHint(e.target.value)}
        placeholder={t.words.hintPlaceholder}
        aria-label={t.words.hintAria}
        className={field}
      />
      <input
        value={related}
        maxLength={MAX_TEXT_LENGTH}
        onChange={(e) => setRelated(e.target.value)}
        placeholder={t.words.relatedPlaceholder}
        aria-label={t.words.relatedAria}
        className={field}
      />
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      <div className="flex gap-2">
        <Button fullWidth onClick={onCancel}>
          {t.common.cancel}
        </Button>
        <Button fullWidth variant="primary" type="submit">
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
