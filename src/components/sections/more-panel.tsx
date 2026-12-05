import Link from 'next/link'
import { pages } from '@/content/pages'

/** An honest placeholder after the real projects: no invented names, just an invitation. */
export function MorePanel() {
  return (
    <div className="flex h-full min-h-60 flex-col justify-center rounded-card border border-dashed border-line-strong p-8">
      <h3 className="font-sans text-h3">{pages.projects.moreTitle}</h3>
      <p className="mt-3 max-w-[40ch] text-ink-muted">{pages.projects.moreText}</p>
      <Link href="/contact" className="text-link mt-4 inline-flex min-h-11 items-center font-semibold">
        {pages.projects.moreAction}
      </Link>
    </div>
  )
}
