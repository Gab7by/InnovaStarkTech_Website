import type { ReactNode } from 'react'

/** The opening of every inner page: its one heading and a short lead. */
export function PageHeader({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  return (
    <div className="container-page pt-14 sm:pt-24">
      <h1 className="max-w-4xl text-display break-words">{title}</h1>
      {lead && <p className="mt-6 max-w-[62ch] text-lead text-ink-muted">{lead}</p>}
      {children}
    </div>
  )
}
