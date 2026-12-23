import { ArrowLeft } from 'lucide-react'

interface Props {
  title: string
  onBack: () => void
  backLabel?: string
}

export default function ScreenHeader({ title, onBack, backLabel = 'Voltar' }: Props) {
  return (
    <header className="mb-5 flex items-center gap-2">
      <button
        type="button"
        onClick={onBack}
        aria-label={backLabel}
        className="flex size-12 shrink-0 items-center justify-center rounded-2xl text-fg-muted transition hover:bg-surface-2 hover:text-fg"
      >
        <ArrowLeft className="size-6" aria-hidden="true" />
      </button>
      <h1 className="truncate text-2xl font-bold tracking-tight">{title}</h1>
    </header>
  )
}
