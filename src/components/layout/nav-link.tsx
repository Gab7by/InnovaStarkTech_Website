'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'
import { currentState } from '@/lib/nav'

/** A menu link that says where you are: the page itself, or the section it belongs to. */
export function NavLink({
  href,
  excludes,
  ...props
}: Omit<ComponentProps<typeof Link>, 'href'> & { href: string; excludes?: string[] }) {
  const pathname = usePathname()

  return <Link {...props} href={href} aria-current={currentState(pathname, href, excludes)} />
}
