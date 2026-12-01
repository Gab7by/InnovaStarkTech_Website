import Link from 'next/link'
import { SectorArt } from '@/components/illustrations/sector-art'
import { CtaBand } from '@/components/sections/cta-band'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { pages } from '@/content/pages'
import { sectors } from '@/content/sectors'
import { services } from '@/content/services'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Industries',
  description: pages.industries.description,
  path: '/industries',
})

export default function IndustriesPage() {
  const copy = pages.industries

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} />

      {sectors.map((sector) => (
        <Section key={sector.id} id={sector.id} labelledBy={`${sector.id}-title`}>
          <div className="grid gap-10 border-t border-line pt-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div>
              <h2 id={`${sector.id}-title`} className="text-h2">
                {sector.name}
              </h2>
              <div className="mt-8">
                <SectorArt sector={sector.id} />
              </div>
            </div>
            <div>
              <p className="max-w-[56ch] text-lead">{sector.challenge}</p>
              <h3 className="mt-10 text-h3">{copy.solutions}</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-muted marker:text-ink-subtle">
                {sector.solutions.map((solution) => (
                  <li key={solution}>{solution}</li>
                ))}
              </ul>
              <h3 className="mt-10 text-h3">{copy.services}</h3>
              <ul className="mt-2">
                {services
                  .filter((service) => sector.services.includes(service.slug))
                  .map((service) => (
                    <li key={service.slug}>
                      <Link href={`/services/${service.slug}`} className="text-link inline-flex min-h-11 items-center">
                        {service.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </Section>
      ))}

      <CtaBand />
    </>
  )
}
