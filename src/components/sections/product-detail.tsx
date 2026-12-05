import { ButtonLink } from '@/components/ui/button-link'
import { ExternalLink } from '@/components/ui/external-link'
import { PageHeader } from '@/components/ui/page-header'
import { Screenshot } from '@/components/ui/screenshot'
import { Section } from '@/components/ui/section'
import { pages } from '@/content/pages'
import type { Project } from '@/content/types'
import { CtaBand } from './cta-band'
import { CategoryChips } from './project-card'

/** A commercial product's page: what it does, how it looks, how to start and what it costs. */
export function ProductDetail({ project }: { project: Project }) {
  const product = project.product
  if (!product) throw new Error(`${project.slug} has no product page content`)

  const demo = `/contact?topic=${product.topic}`
  const live = project.links.find((link) => link.kind === 'visit')
  const copy = pages.product

  return (
    <>
      <PageHeader title={project.name} lead={project.summary}>
        <div className="mt-6">
          <CategoryChips project={project} />
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href={demo} variant="primary">
            {copy.demo}
          </ButtonLink>
          <ButtonLink href={demo} variant="secondary">
            {copy.sales}
          </ButtonLink>
        </div>
        {live && (
          <div className="mt-2">
            <ExternalLink href={live.href}>
              {copy.explore} {project.name}
            </ExternalLink>
          </div>
        )}
      </PageHeader>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-14">
          <div className="flex flex-col gap-4">
            <p className="text-lead">{project.description}</p>
            <p className="text-ink-muted">{project.problem}</p>
            <p className="text-ink-muted">{project.solution}</p>
          </div>
          <Screenshot shot={project.screenshots[0]} preload sizes="(min-width: 1024px) 700px, 100vw" />
        </div>
      </Section>

      <Section labelledBy="capabilities-title">
        <h2 id="capabilities-title" className="text-h2">
          {product.capabilitiesHeading}
        </h2>
        <div className="mt-10">
          {product.groups.map((group) => {
            const shot = group.shot === undefined ? undefined : project.screenshots[group.shot]

            return (
              <div
                key={group.id}
                className="grid gap-8 border-t border-line py-10 lg:grid-cols-2 lg:items-center lg:gap-14"
              >
                <div className="min-w-0">
                  <h3 className="text-h3 break-words">{group.title}</h3>
                  <p className="mt-3 text-ink-muted">{group.summary}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-ink-subtle">
                    {group.items.map((item) => (
                      <li key={item} className="break-words">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                {shot && <Screenshot shot={shot} crop sizes="(min-width: 1024px) 560px, 100vw" />}
              </div>
            )
          })}
        </div>
      </Section>

      <Section labelledBy="see-title">
        <h2 id="see-title" className="text-h2">
          {copy.screens}
        </h2>
        <ul className="mt-8 grid items-start gap-8 sm:grid-cols-2">
          {project.screenshots.map((shot) => (
            <li key={shot.alt}>
              <figure>
                <Screenshot shot={shot} sizes="(min-width: 640px) 50vw, 100vw" />
                {shot.caption && <figcaption className="mt-3 text-small text-ink-muted">{shot.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="steps-title">
        <h2 id="steps-title" className="text-h2">
          {copy.steps}
        </h2>
        <ol className="mt-8 border-t border-line">
          {product.steps.map((step, index) => (
            <li
              key={step.name}
              className="grid gap-2 border-b border-line py-6 sm:grid-cols-[4rem_16rem_1fr] sm:items-baseline sm:gap-6"
            >
              <span aria-hidden="true" className="font-display text-h3 text-ink-subtle">
                {index + 1}
              </span>
              <h3 className="text-h3">{step.name}</h3>
              <p className="max-w-[56ch] text-ink-muted">{step.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="pricing-title">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <h2 id="pricing-title" className="text-h2">
            {product.pricing.title}
          </h2>
          <div>
            <ul className="border-t border-line">
              {product.pricing.points.map((point) => (
                <li key={point} className="border-b border-line py-4 text-lead">
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-ink-muted">{product.pricing.note}</p>
            {product.pricing.link && (
              <div className="mt-1">
                <ExternalLink href={product.pricing.link.href}>{product.pricing.link.label}</ExternalLink>
              </div>
            )}
            <div className="mt-6 flex flex-col sm:flex-row">
              <ButtonLink href={demo} variant="primary">
                {copy.getStarted}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="records-title">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <h2 id="records-title" className="text-h2">
            {product.records.title}
          </h2>
          <ul className="border-t border-line">
            {product.records.points.map((point) => (
              <li key={point} className="border-b border-line py-4 text-lead">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand
        href={demo}
        label={copy.demo}
        heading={product.closing.heading}
        body={product.closing.body}
        secondary={{ href: demo, label: copy.sales }}
      />
    </>
  )
}
