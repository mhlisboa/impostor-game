import { Check, Pencil, Trash2, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import AddForm from '../components/AddForm.tsx'
import ConfirmDialog from '../components/ConfirmDialog.tsx'
import Screen from '../components/Screen.tsx'
import ScreenHeader from '../components/ScreenHeader.tsx'
import { useI18n } from '../i18n/index.ts'
import type { Player } from '../types/index.ts'
import { MAX_NAME_LENGTH } from '../utils/text.ts'

interface Props {
  players: Player[]
  onAdd: (name: string) => string | null
  onRename: (id: string, name: string) => string | null
  onRemove: (id: string) => void
  onBack: () => void
}

export default function PlayersPage({ players, onAdd, onRename, onRemove, onBack }: Props) {
  const { t } = useI18n()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [toDelete, setToDelete] = useState<Player | null>(null)

  return (
    <Screen>
      <ScreenHeader title={t.players.title} onBack={onBack} />
      <p className="mb-4 text-sm text-fg-muted">{t.players.description}</p>
      <AddForm
        placeholder={t.players.placeholder}
        buttonLabel={t.players.saveButton}
        maxLength={MAX_NAME_LENGTH}
        onSubmit={onAdd}
      />

      <ul className="mt-6 flex flex-col gap-2">
        {players.length === 0 && (
          <li className="rounded-2xl border border-dashed border-border p-6 text-center text-fg-muted">
            {t.players.empty}
          </li>
        )}
        {players.map((p) =>
          editingId === p.id ? (
            <EditRow
              key={p.id}
              player={p}
              onSave={(name) => {
                const err = onRename(p.id, name)
                if (err === null) setEditingId(null)
                return err
              }}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <li
              key={p.id}
              className="flex items-center gap-1 rounded-2xl border border-border bg-surface py-1 pr-1 pl-4"
            >
              <span className="min-w-0 flex-1 truncate font-medium">{p.name}</span>
              <IconButton label={t.players.editAria(p.name)} onClick={() => setEditingId(p.id)}>
                <Pencil className="size-5" aria-hidden="true" />
              </IconButton>
              <IconButton label={t.players.deleteAria(p.name)} onClick={() => setToDelete(p)}>
                <Trash2 className="size-5" aria-hidden="true" />
              </IconButton>
            </li>
          ),
        )}
      </ul>

      {toDelete && (
        <ConfirmDialog
          title={t.players.deleteTitle}
          message={t.players.deleteMessage(toDelete.name)}
          confirmLabel={t.common.delete}
          onCancel={() => setToDelete(null)}
          onConfirm={() => {
            onRemove(toDelete.id)
            setToDelete(null)
          }}
        />
      )}
    </Screen>
  )
}

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-11 shrink-0 items-center justify-center rounded-xl text-fg-muted transition hover:bg-surface-2 hover:text-fg"
    >
      {children}
    </button>
  )
}

function EditRow({
  player,
  onSave,
  onCancel,
}: {
  player: Player
  onSave: (name: string) => string | null
  onCancel: () => void
}) {
  const { t } = useI18n()
  const [value, setValue] = useState(player.name)
  const [error, setError] = useState<string | null>(null)

  function submit(e: FormEvent) {
    e.preventDefault()
    setError(onSave(value))
  }

  return (
    <li className="rounded-2xl border border-accent/60 bg-surface p-2">
      <form onSubmit={submit} className="flex items-center gap-1" noValidate>
        <input
          autoFocus
          value={value}
          maxLength={MAX_NAME_LENGTH}
          onChange={(e) => {
            setValue(e.target.value)
            setError(null)
          }}
          aria-label={t.players.newNameAria}
          className="min-h-11 min-w-0 flex-1 rounded-xl bg-surface-2 px-3 text-base"
        />
        <button
          type="submit"
          aria-label={t.players.saveNameAria}
          className="flex size-11 items-center justify-center rounded-xl text-success hover:bg-surface-2"
        >
          <Check className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={t.players.cancelEditAria}
          onClick={onCancel}
          className="flex size-11 items-center justify-center rounded-xl text-fg-muted hover:bg-surface-2"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </form>
      {error && (
        <p role="alert" className="px-1 pt-1 text-sm text-danger">
          {error}
        </p>
      )}
    </li>
  )
}
