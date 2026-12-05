'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import type { NavItem } from '@/lib/nav'
import { NavLink } from './nav-link'

const ID = 'site-menu'

/** Opens and closes with the native popover attributes, so it works before or without JavaScript. */
export function MobileMenu({ items }: { items: NavItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()

  function close() {
    if (dialog.current?.matches(':popover-open')) dialog.current.hidePopover()
  }

  useEffect(close, [pathname])

  return (
    <div className="md:hidden">
      <button
        type="button"
        popoverTarget={ID}
        className="min-h-11 min-w-11 rounded-full border border-line-strong px-5 font-semibold"
      >
        Menu
      </button>
      <dialog
        id={ID}
        ref={dialog}
        popover="auto"
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-canvas px-5 py-3 text-ink"
      >
        <div className="flex justify-end">
          <button
            type="button"
            popoverTarget={ID}
            popoverTargetAction="hide"
            className="min-h-11 rounded-full border border-line-strong px-5 font-semibold"
          >
            Close
          </button>
        </div>
        <nav aria-label="Main" className="mt-6 flex flex-col">
          {items.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              excludes={item.excludes}
              onClick={close}
              className="flex min-h-14 items-center border-b border-line text-h3 decoration-2 underline-offset-8 aria-[current]:underline"
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            href="/contact"
            onClick={close}
            className="mt-8 flex min-h-12 items-center justify-center rounded-full bg-orange px-6 font-semibold text-canvas"
          >
            Book a consultation
          </Link>
        </nav>
      </dialog>
    </div>
  )
}
