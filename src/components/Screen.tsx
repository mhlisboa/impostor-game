import type { ReactNode } from 'react'

/** Container padrão de tela: coluna mobile-first com respeito às áreas seguras. */
export default function Screen({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <main
      className={`mx-auto flex min-h-dvh w-full max-w-md animate-fade-up flex-col px-4 pt-[calc(var(--safe-top)+1rem)] pb-[calc(var(--safe-bottom)+1rem)] ${className}`}
    >
      {children}
    </main>
  )
}
