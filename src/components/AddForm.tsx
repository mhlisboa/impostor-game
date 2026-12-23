import { Plus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import Button from './Button.tsx'

interface Props {
  placeholder: string
  buttonLabel: string
  maxLength?: number
  /** Retorna a mensagem de erro, ou `null` em caso de sucesso (o campo é limpo). */
  onSubmit: (value: string) => string | null
}

/** Campo de texto com botão de adicionar e mensagem de erro. */
export default function AddForm({ placeholder, buttonLabel, maxLength, onSubmit }: Props) {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const result = onSubmit(value)
    setError(result)
    if (result === null) setValue('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex gap-2">
        <input
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            setError(null)
          }}
          placeholder={placeholder}
          maxLength={maxLength}
          aria-label={placeholder}
          aria-invalid={error !== null}
          autoComplete="off"
          enterKeyHint="done"
          className="min-h-12 min-w-0 flex-1 rounded-2xl border border-border bg-surface px-4 text-base text-fg placeholder:text-fg-muted/70"
        />
        <Button type="submit" variant="primary" icon={<Plus className="size-5" aria-hidden="true" />}>
          {buttonLabel}
        </Button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </form>
  )
}
