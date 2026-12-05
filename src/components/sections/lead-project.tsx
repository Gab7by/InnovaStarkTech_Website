import Link from 'next/link'
import { ButtonLink } from '@/components/ui/button-link'
import { ExternalLink } from '@/components/ui/external-link'
import { Screenshot } from '@/components/ui/screenshot'
import { pages } from '@/content/pages'
import type { Project } from '@/content/types'
import { CategoryChips } from './project-card'

/** The product the company sells, given the whole width at the top of the Projects page. */
export function LeadProject({ project }: { project: Project }) {
  const topic = project.product?.topic ?? 'other'
  const live = project.links.find((link) => link.kind === 'visit')

  return (
    <article className="grid min-w-0 gap-8 rounded-card border border-line bg-surface-1 p-6 sm:p-8 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-12">
      <div className="min-w-0">
        <p className="inline-block rounded-full bg-navy px-4 py-1 text-small font-semibold">
          {pages.projects.flagshipBadge}
        </p>
        <h2 className="mt-5 text-h2 break-words">{project.name}</h2>
        <div className="mt-4">
          <CategoryChips project={project} />
        </div>
        <p className="mt-5 text-lead">{project.summary}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href={`/contact?topic=${topic}`} variant="primary">
            {pages.product.demo}
          </ButtonLink>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-line-strong px-6 py-2 font-semibold hover:border-ink"
          >
            View {project.name}
          </Link>
        </div>
        {live && (
          <div className="mt-2">
            <ExternalLink href={live.href}>
              {pages.product.explore} {project.name}
            </ExternalLink>
          </div>
        )}
      </div>
      <div className="min-w-0">
        <Screenshot shot={project.screenshots[0]} preload sizes="(min-width: 1024px) 700px, 100vw" />
      </div>
    </article>
  )
}
