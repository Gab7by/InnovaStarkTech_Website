import { Card } from '@/components/ui/card'
import type { Service } from '@/content/types'

export function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <li key={service.slug}>
          <Card href={`/services/${service.slug}`}>
            <h3 className="text-h3">{service.title}</h3>
            <p className="mt-3 text-ink-muted">{service.summary}</p>
          </Card>
        </li>
      ))}
    </ul>
  )
}
