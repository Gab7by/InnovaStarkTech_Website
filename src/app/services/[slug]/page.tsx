import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CtaBand } from '@/components/sections/cta-band'
import { ButtonLink } from '@/components/ui/button-link'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { pages } from '@/content/pages'
import { sectors } from '@/content/sectors'
import { services } from '@/content/services'

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

type Props = { params: Promise<{ slug: string }> }

const find = async (params: Props['params']) => {
  const { slug } = await params
  return services.find((service) => service.slug === slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await find(params)
  return service ? { title: service.title, description: service.summary } : {}
}

export default async function ServicePage({ params }: Props) {
  const service = await find(params)
  if (!service) notFound()

  const copy = pages.services
  const contact = `/contact?topic=${service.slug}`
  const columns = [
    { id: 'problems', title: copy.problems, items: service.problems },
    { id: 'benefits', title: copy.benefits, items: service.benefits },
  ]

  return (
    <>
      <PageHeader title={service.title} lead={service.summary}>
        <p className="mt-5 max-w-[62ch] text-ink-muted">{service.intro}</p>
        <div className="mt-8 flex flex-col sm:flex-row">
          <ButtonLink href={contact} variant="primary">
            {copy.cta}
          </ButtonLink>
        </div>
      </PageHeader>

      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          {columns.map((column) => (
            <div key={column.id}>
              <h2 className="text-h2">{column.title}</h2>
              <ul className="mt-6 border-t border-line">
                {column.items.map((item) => (
                  <li key={item} className="border-b border-line py-5 text-lead">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="mt-16 text-h3">{copy.sectors}</h2>
        <ul className="mt-3 flex flex-wrap gap-x-8">
          {sectors
            .filter((sector) => service.sectors.includes(sector.id))
            .map((sector) => (
              <li key={sector.id}>
                <Link href={`/industries#${sector.id}`} className="text-link inline-flex min-h-11 items-center">
                  {sector.name}
                </Link>
              </li>
            ))}
        </ul>
      </Section>

      <CtaBand href={contact} />
    </>
  )
}
