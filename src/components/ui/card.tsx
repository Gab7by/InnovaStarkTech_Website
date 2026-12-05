import Link from 'next/link'
import type { ReactNode } from 'react'

const base = 'block h-full rounded-card border border-line bg-surface-1 p-6'

/** A surface for one item. With `href` the whole card is the link and lifts on hover. */
export function Card({ href, children }: { href?: string; children: ReactNode }) {
  if (!href) return <div className={base}>{children}</div>

  return (
    <Link
      href={href}
      className={`${base} duration-250 ease-out-soft hover:border-line-strong motion-safe:transition motion-safe:hover:-translate-y-0.5`}
    >
      {children}
    </Link>
  )
}
