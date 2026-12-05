'use client'

import { useState } from 'react'
import { pages } from '@/content/pages'
import type { CategoryId, Project } from '@/content/types'
import { categoriesInUse, filterByCategory } from '@/lib/projects'
import { useInteractive } from '@/lib/use-interactive'
import { MorePanel } from './more-panel'
import { ProjectCard } from './project-card'

const chip =
  'inline-flex min-h-11 items-center rounded-full border px-4 font-semibold duration-150 motion-safe:transition-colors'

/**
 * The project grid with category filters. Without JavaScript, and before the page is interactive,
 * every card shows and there are no buttons that would do nothing.
 */
export function ProjectBrowser({ projects, heading = 'h3' }: { projects: Project[]; heading?: 'h2' | 'h3' }) {
  const [selected, setSelected] = useState<CategoryId | 'all'>('all')
  const interactive = useInteractive()
  const used = categoriesInUse(projects)
  const shown = filterByCategory(projects, selected)
  const filters = interactive && used.length >= 2

  return (
    <div>
      {filters && (
        <div role="group" aria-label={pages.projects.filterLabel} className="mb-8 flex flex-wrap gap-2">
          {[{ id: 'all' as const, label: pages.projects.filterAll }, ...used].map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected === option.id}
              onClick={() => setSelected(option.id)}
              className={`${chip} ${
                selected === option.id
                  ? 'border-ink bg-surface-2 text-ink'
                  : 'border-line-strong text-ink-muted hover:border-ink'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
      {filters && (
        <p aria-live="polite" className="sr-only">
          Showing {shown.length} of {projects.length}
        </p>
      )}
      <ul className="grid gap-12 md:grid-cols-2">
        {shown.map((project, index) => (
          <li key={project.slug} className="min-w-0">
            <ProjectCard project={project} variant="tile" heading={heading} priority={index === 0 && heading === 'h2'} />
          </li>
        ))}
        {projects.length < 6 && (
          <li className="min-w-0">
            <MorePanel />
          </li>
        )}
      </ul>
    </div>
  )
}
