import type { ReactNode } from 'react'
import { pages } from '@/content/pages'

/** A text link to another site: opens in a new tab, safely, and says so to screen readers. */
export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className ?? 'text-link inline-flex min-h-11 items-center font-semibold'}
    >
      {children}
      <span className="sr-only"> {pages.project.opensNewTab}</span>
    </a>
  )
}
