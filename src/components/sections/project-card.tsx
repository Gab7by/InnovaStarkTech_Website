import Link from 'next/link'
import { Screenshot } from '@/components/ui/screenshot'
import { categoryLabel } from '@/content/categories'
import { pages } from '@/content/pages'
import { sectors } from '@/content/sectors'
import type { Project } from '@/content/types'
import { ExternalLink } from '@/components/ui/external-link'
import { ProjectActions } from './project-actions'

export function CategoryChips({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {project.categories.map((id) => (
        <li key={id} className="rounded-full border border-line-strong px-3 py-1 text-small text-ink-muted">
          {categoryLabel(id)}
        </li>
      ))}
    </ul>
  )
}

/**
 * A launched project. `row` is the wide layout (homepage and detailed lists); `tile` is the grid
 * card. `detailed` adds the full description and the remaining screenshots.
 */
export function ProjectCard({
  project,
  priority,
  detailed,
  heading: Heading = 'h3',
  variant = 'row',
}: {
  project: Project
  priority?: boolean
  detailed?: boolean
  /** Match the page outline: `h2` when the card sits directly under the page heading. */
  heading?: 'h2' | 'h3'
  variant?: 'row' | 'tile'
}) {
  const [first, ...rest] = project.screenshots
  const sector = sectors.find((item) => item.id === project.sector)
  const meta = [sector?.name ?? categoryLabel(project.categories[0]), project.year].filter(Boolean).join(', ')
  const page = `/projects/${project.slug}`
  const primary = project.links[0]

  if (variant === 'tile') {
    return (
      <article className="reveal flex h-full min-w-0 flex-col gap-5">
        <Screenshot shot={first} preload={priority} crop sizes="(min-width: 768px) 50vw, 100vw" />
        <div className="flex min-w-0 flex-1 flex-col">
          <CategoryChips project={project} />
          <Heading className="mt-4 font-sans text-h3 break-words">{project.name}</Heading>
          <p className="mt-3 text-ink-muted">{project.summary}</p>
          <div className="mt-auto flex flex-wrap items-center gap-x-6 pt-4">
            <Link href={page} className="text-link inline-flex min-h-11 items-center font-semibold">
              {pages.projects.viewProject}
              <span className="sr-only"> {project.name}</span>
            </Link>
            <ExternalLink href={primary.href}>{primary.label}</ExternalLink>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="reveal grid min-w-0 gap-6 lg:grid-cols-2 lg:items-center lg:gap-14">
      <div className="min-w-0">
        <Screenshot shot={first} preload={priority} />
        {detailed && rest.length > 0 && (
          <ul className="mt-4 grid grid-cols-2 items-start gap-4">
            {rest.map((shot) => (
              <li key={shot.alt}>
                <Screenshot shot={shot} />
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="min-w-0">
        <CategoryChips project={project} />
        <Heading className="mt-4 font-sans text-h3 break-words">{project.name}</Heading>
        <p className="mt-2 text-small text-ink-subtle">{meta}</p>
        <p className="mt-4 text-lead">{project.summary}</p>
        {detailed && <p className="mt-4 text-ink-muted">{project.description}</p>}
        <Link href={page} className="text-link mt-4 inline-flex min-h-11 items-center font-semibold">
          {pages.projects.viewProject}
          <span className="sr-only"> {project.name}</span>
        </Link>
        <div className="mt-2">
          <ProjectActions project={project} />
        </div>
      </div>
    </article>
  )
}
