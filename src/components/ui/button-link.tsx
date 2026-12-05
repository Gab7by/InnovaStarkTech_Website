import Link from 'next/link'
import type { ReactNode } from 'react'

const variants = {
  primary: 'bg-orange text-canvas hover:bg-orange-hover',
  secondary: 'border border-line-strong text-ink hover:border-ink',
}

export function ButtonLink({
  href,
  variant,
  children,
}: {
  href: string
  variant: keyof typeof variants
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 py-2 text-center font-semibold duration-150 ease-out-soft motion-safe:transition-colors ${variants[variant]}`}
    >
      {children}
    </Link>
  )
}
