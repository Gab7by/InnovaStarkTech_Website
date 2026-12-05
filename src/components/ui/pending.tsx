import { isProduction } from '@/lib/env'

/** Marks a detail the company still has to supply. Never rendered in production. */
export function Pending({ label }: { label: string }) {
  if (isProduction()) return null

  return (
    <span className="inline-block rounded-field border border-dashed border-line-strong px-2 py-0.5 text-small text-ink-muted">
      Pending: {label}
    </span>
  )
}
