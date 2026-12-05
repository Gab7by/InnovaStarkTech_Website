import Link from 'next/link'
import type { ReactNode } from 'react'
import { pages } from '@/content/pages'

const variants = {
  primary: 'bg-orange text-canvas hover:bg-orange-hover',
  secondary: 'border border-line-strong text-ink hover:border-ink',
}

const base =
  'inline-flex min-h-12 items-center justify-center rounded-full px-6 py-2 text-center font-semibold duration-150 ease-out-soft motion-safe:transition-colors'

/** A button-shaped link. An address on another site opens in a new tab, and says so. */
export function ButtonLink({
  href,
  variant,
  children,
}: {
  href: string
  variant: keyof typeof variants
  children: ReactNode
}) {
  const className = `${base} ${variants[variant]}`

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
        <span className="sr-only"> {pages.project.opensNewTab}</span>
      </a>
    )
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}
