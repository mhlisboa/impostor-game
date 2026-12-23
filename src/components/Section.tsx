import type { ReactNode } from 'react'

interface Props {
  title: string
  description?: string
  children: ReactNode
}

export default function Section({ title, description, children }: Props) {
  return (
    <section className="mb-6">
      <h2 className="text-sm font-semibold tracking-wide text-fg-muted uppercase">{title}</h2>
      {description && <p className="mt-1 text-sm text-fg-muted">{description}</p>}
      <div className="mt-3">{children}</div>
    </section>
  )
}
