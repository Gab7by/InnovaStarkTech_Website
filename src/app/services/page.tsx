import Link from 'next/link'
import { CtaBand } from '@/components/sections/cta-band'
import { PageHeader } from '@/components/ui/page-header'
import { pages } from '@/content/pages'
import { services } from '@/content/services'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Services',
  description: pages.services.description,
  path: '/services',
})

export default function ServicesPage() {
  return (
    <>
      <PageHeader title={pages.services.title} lead={pages.services.lead} />

      <div className="container-page py-section">
        <ul className="border-t border-line">
          {services.map((service) => (
            <li key={service.slug} className="border-b border-line">
              <Link
                href={`/services/${service.slug}`}
                className="group grid gap-6 py-10 lg:grid-cols-[5fr_7fr] lg:gap-16"
              >
                <h2 className="text-h2 group-hover:text-orange">{service.title}</h2>
                <div>
                  <p className="max-w-[60ch] text-lead">{service.summary}</p>
                  <ul className="mt-5 list-disc space-y-2 pl-5 text-ink-muted marker:text-ink-subtle">
                    {service.benefits.map((benefit) => (
                      <li key={benefit}>{benefit}</li>
                    ))}
                  </ul>
                  <span className="text-link mt-5 inline-block font-semibold group-hover:text-orange">
                    {pages.services.rowAction}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <CtaBand />
    </>
  )
}
