import { useI18n } from '../i18n/index.ts'
import Button from './Button.tsx'

interface Props {
  title: string
  message: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDialog({ title, message, confirmLabel, onConfirm, onCancel }: Props) {
  const { t } = useI18n()
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
    >
      <div className="w-full max-w-sm animate-fade-up rounded-card border border-border bg-surface p-5">
        <h2 id="confirm-title" className="text-lg font-bold">
          {title}
        </h2>
        <p className="mt-2 text-fg-muted">{message}</p>
        <div className="mt-5 flex gap-3">
          <Button fullWidth onClick={onCancel}>
            {t.common.cancel}
          </Button>
          <Button fullWidth variant="primary" onClick={onConfirm} className="!bg-danger !shadow-none">
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
