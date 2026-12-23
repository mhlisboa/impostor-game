import { VenetianMask } from 'lucide-react'

export default function Logo({ size = 'lg' }: { size?: 'md' | 'lg' }) {
  const box = size === 'lg' ? 'size-28' : 'size-16'
  const icon = size === 'lg' ? 'size-16' : 'size-9'
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute inset-0 -rotate-6 rounded-[2rem] bg-accent/30 blur-xl"
      />
      <div
        className={`relative flex ${box} rotate-3 items-center justify-center rounded-[2rem] border border-accent/40 bg-linear-to-br from-surface-2 to-surface`}
      >
        <VenetianMask className={`${icon} text-accent`} aria-hidden="true" />
      </div>
    </div>
  )
}
