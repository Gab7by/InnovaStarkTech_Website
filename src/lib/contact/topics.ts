// Shared with the browser, so this file must not import the validator: zod probes `eval`,
// which the content security policy blocks, and it would add weight to the page.
import { services } from '@/content/services'
import type { ServiceSlug } from '@/content/types'

export type Topic = ServiceSlug | 'clinislab-demo' | 'partnership' | 'other'

export const topicOptions: { value: Topic; label: string }[] = [
  ...services.map((service) => ({ value: service.slug, label: service.title })),
  { value: 'clinislab-demo', label: 'ClinisLab demo' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'other', label: 'Something else' },
]

export const topics: Topic[] = topicOptions.map((option) => option.value)
