'use client'

import { pages } from '@/content/pages'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container-page py-section text-center">
      <h1 className="text-display">{pages.error.title}</h1>
      <p className="mx-auto mt-5 max-w-[48ch] text-lead text-ink-muted">{pages.error.lead}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 min-h-12 rounded-full bg-orange px-6 font-semibold text-canvas hover:bg-orange-hover"
      >
        {pages.error.retry}
      </button>
    </div>
  )
}
