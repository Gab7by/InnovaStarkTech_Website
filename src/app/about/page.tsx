import { CtaBand } from '@/components/sections/cta-band'
import { Direction } from '@/components/sections/direction'
import { WhyUs } from '@/components/sections/why-us'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { about } from '@/content/about'
import { pages } from '@/content/pages'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'About',
  description: pages.about.description,
  path: '/about',
})

export default function AboutPage() {
  const copy = pages.about

  return (
    <>
      <PageHeader title={copy.title} lead={about.introduction[0]} />

      <Section labelledBy="story-title">
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <h2 id="story-title" className="text-h2">
            {copy.story}
          </h2>
          <div className="flex max-w-[62ch] flex-col gap-5 text-lead text-ink-muted">
            {about.introduction.slice(1).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section labelledBy="philosophy-title" tone="navy">
        <h2 id="philosophy-title" className="text-h2">
          {copy.philosophy}
        </h2>
        <blockquote className="mt-8 max-w-4xl font-display text-h2 text-balance">
          <p>“{about.philosophy.quote}”</p>
        </blockquote>
        <div className="mt-8 flex max-w-[62ch] flex-col gap-4 text-ink-muted">
          {about.philosophy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Direction title={copy.direction} />

      <Section labelledBy="values-title">
        <h2 id="values-title" className="text-h2">
          {copy.values}
        </h2>
        <div className="mt-10">
          <WhyUs items={about.values} />
        </div>
      </Section>

      <Section labelledBy="approach-title">
        <h2 id="approach-title" className="text-h2">
          {copy.approach}
        </h2>
        <ol className="mt-10 border-t border-line">
          {about.approach.map((step, index) => (
            <li key={step.name} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[4rem_14rem_1fr] sm:items-baseline sm:gap-6">
              <span aria-hidden="true" className="font-display text-h3 text-ink-subtle">
                {index + 1}
              </span>
              <h3 className="text-h3">{step.name}</h3>
              <p className="max-w-[56ch] text-ink-muted">{step.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand />
    </>
  )
}
