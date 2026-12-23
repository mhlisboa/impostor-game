import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: 'md' | 'lg'
  icon?: ReactNode
  fullWidth?: boolean
}

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-accent text-accent-fg shadow-lg shadow-accent/25 enabled:hover:brightness-110 enabled:active:scale-[0.98]',
  secondary:
    'bg-surface-2 text-fg border border-border enabled:hover:bg-border enabled:active:scale-[0.98]',
  ghost: 'bg-transparent text-fg-muted enabled:hover:bg-surface-2 enabled:hover:text-fg',
  danger:
    'bg-transparent text-danger border border-danger/50 enabled:hover:bg-danger/10 enabled:active:scale-[0.98]',
}

export default function Button({
  variant = 'secondary',
  size = 'md',
  icon,
  fullWidth,
  className = '',
  children,
  type = 'button',
  ...rest
}: Props) {
  const sizing = size === 'lg' ? 'min-h-16 px-6 text-lg' : 'min-h-12 px-4 text-base'
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${sizing} ${VARIANTS[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  )
}
