import { ButtonLink } from '@/components/ui/button-link'
import { Screenshot } from '@/components/ui/screenshot'
import { Section } from '@/components/ui/section'
import { home } from '@/content/home'
import type { Project } from '@/content/types'

/** The homepage section for the commercial product: a plain pitch, four real capabilities, two buttons. */
export function ProductFeature({ project }: { project: Project }) {
  const topic = project.product?.topic ?? 'other'

  return (
    <Section labelledBy="clinislab-title" tone="navy">
      <div className="grid gap-12 lg:grid-cols-[6fr_6fr] lg:items-center lg:gap-16">
        <div>
          <h2 id="clinislab-title" className="text-h2">
            {home.product.heading}
          </h2>
          <p className="mt-5 max-w-[56ch] text-lead text-ink-muted">{home.product.lead}</p>
          <ul className="mt-6 border-t border-line-strong">
            {home.product.highlights.map((highlight) => (
              <li key={highlight} className="border-b border-line-strong py-3">
                {highlight}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`/contact?topic=${topic}`} variant="primary">
              {home.product.primary}
            </ButtonLink>
            <ButtonLink href={`/projects/${project.slug}`} variant="secondary">
              {home.product.secondary}
            </ButtonLink>
          </div>
        </div>
        <div className="min-w-0">
          <Screenshot shot={project.screenshots[0]} sizes="(min-width: 1024px) 560px, 100vw" />
        </div>
      </div>
    </Section>
  )
}
