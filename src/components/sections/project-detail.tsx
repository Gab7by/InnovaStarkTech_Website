import Link from 'next/link'
import { PageHeader } from '@/components/ui/page-header'
import { Screenshot } from '@/components/ui/screenshot'
import { Section } from '@/components/ui/section'
import { pages } from '@/content/pages'
import { services } from '@/content/services'
import type { Project } from '@/content/types'
import { CtaBand } from './cta-band'
import { CategoryChips } from './project-card'
import { ProjectActions } from './project-actions'

/** A project's own page: the problem, what was built, its features and real screens. */
export function ProjectDetail({ project }: { project: Project }) {
  const [hero, ...more] = project.screenshots
  const related = services.filter((service) => project.services.includes(service.slug))
  const copy = pages.project

  return (
    <>
      <PageHeader title={project.name} lead={project.summary}>
        <div className="mt-6">
          <CategoryChips project={project} />
        </div>
        <p className="mt-6 max-w-[62ch] text-ink-muted">{project.description}</p>
        <div className="mt-8">
          <ProjectActions project={project} />
        </div>
      </PageHeader>

      <Section>
        <div className="mx-auto max-w-4xl">
          <Screenshot shot={hero} preload sizes="(min-width: 1024px) 896px, 100vw" />
        </div>
      </Section>

      <Section labelledBy="problem-title">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <h2 id="problem-title" className="text-h2">
            {copy.problem}
          </h2>
          <p className="max-w-[60ch] text-lead">{project.problem}</p>
        </div>
      </Section>

      <Section labelledBy="solution-title">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <h2 id="solution-title" className="text-h2">
            {copy.solution}
          </h2>
          <div className="flex max-w-[60ch] flex-col gap-4">
            <p className="text-lead">{project.solution}</p>
            <p className="text-ink-muted">{project.contribution}</p>
            {related.length > 0 && (
              <p className="text-small text-ink-muted">
                {copy.related}:{' '}
                {related.map((service, index) => (
                  <span key={service.slug}>
                    {index > 0 && ', '}
                    <Link href={`/services/${service.slug}`} className="text-link">
                      {service.title}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </div>
        </div>
      </Section>

      <Section labelledBy="features-title">
        <h2 id="features-title" className="text-h2">
          {copy.features}
        </h2>
        <ul className="mt-8 grid gap-x-12 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li key={feature} className="break-words border-t border-line py-4 text-lead">
              {feature}
            </li>
          ))}
        </ul>
      </Section>

      {more.length > 0 && (
        <Section labelledBy="screens-title">
          <h2 id="screens-title" className="text-h2">
            {copy.screens}
          </h2>
          <ul className="mt-8 grid items-start gap-8 sm:grid-cols-2">
            {more.map((shot) => (
              <li key={shot.alt}>
                <figure>
                  <Screenshot shot={shot} sizes="(min-width: 640px) 50vw, 100vw" />
                  {shot.caption && <figcaption className="mt-3 text-small text-ink-muted">{shot.caption}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {project.technologies && project.technologies.length > 0 && (
        <Section labelledBy="technologies-title">
          <h2 id="technologies-title" className="text-h2">
            {copy.technologies}
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li key={technology} className="rounded-full border border-line-strong px-4 py-1">
                {technology}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <CtaBand />
    </>
  )
}
