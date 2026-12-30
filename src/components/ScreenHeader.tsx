import { ArrowLeft } from 'lucide-react'
import { useI18n } from '../i18n/index.ts'

interface Props {
  title: string
  onBack: () => void
  backLabel?: string
}

export default function ScreenHeader({ title, onBack, backLabel }: Props) {
  const { t } = useI18n()
  return (
    <header className="mb-5 flex items-center gap-2">
      <button
        type="button"
        onClick={onBack}
        aria-label={backLabel ?? t.common.back}
        className="flex size-12 shrink-0 items-center justify-center rounded-2xl text-fg-muted transition hover:bg-surface-2 hover:text-fg"
      >
        <ArrowLeft className="size-6" aria-hidden="true" />
      </button>
      <h1 className="truncate text-2xl font-bold tracking-tight">{title}</h1>
    </header>
  )
}
