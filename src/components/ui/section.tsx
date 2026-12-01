import type { ReactNode } from 'react'

export function Section({
  id,
  labelledBy,
  tone = 'canvas',
  children,
}: {
  id?: string
  labelledBy?: string
  tone?: 'canvas' | 'navy'
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-tone={tone}
      className={`scroll-mt-24 py-section ${tone === 'navy' ? 'bg-navy' : ''}`}
    >
      <div className="container-page">{children}</div>
    </section>
  )
}
