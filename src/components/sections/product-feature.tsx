import { ButtonLink } from '@/components/ui/button-link'
import { Screenshot } from '@/components/ui/screenshot'
import { Section } from '@/components/ui/section'
import type { Project } from '@/content/types'

/** The homepage section for the commercial product: a plain pitch, four real capabilities, two buttons. */
export function ProductFeature({ project }: { project: Project }) {
  const product = project.product
  if (!product) throw new Error(`${project.slug} is a flagship but has no product page content`)

  const { teaser, topic } = product
  const id = `${project.slug}-title`

  return (
    <Section labelledBy={id} tone="navy">
      <div className="grid gap-12 lg:grid-cols-[6fr_6fr] lg:items-center lg:gap-16">
        <div>
          <h2 id={id} className="text-h2">
            {teaser.heading}
          </h2>
          <p className="mt-5 max-w-[56ch] text-lead text-ink-muted">{teaser.lead}</p>
          <ul className="mt-6 border-t border-line-strong">
            {teaser.highlights.map((highlight) => (
              <li key={highlight} className="border-b border-line-strong py-3">
                {highlight}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`/contact?topic=${topic}`} variant="primary">
              {teaser.primary}
            </ButtonLink>
            <ButtonLink href={`/projects/${project.slug}`} variant="secondary">
              {teaser.secondary}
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
