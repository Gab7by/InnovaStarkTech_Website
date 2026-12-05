import type { CategoryId } from './types'

const labels = {
  'web-applications': 'Web Applications',
  'mobile-applications': 'Mobile Applications',
  'saas-products': 'SaaS Products',
  'healthcare-technology': 'Healthcare Technology',
  'ecommerce-solutions': 'E-commerce Solutions',
  'business-management-systems': 'Business Management Systems',
  'other-digital-solutions': 'Other Digital Solutions',
} satisfies Record<CategoryId, string>

export type Category = { id: CategoryId; label: string }

/** In the order they are shown. Adding a category here and in `CategoryId` is the whole change. */
export const categories: Category[] = (Object.keys(labels) as CategoryId[]).map((id) => ({
  id,
  label: labels[id],
}))

export const categoryLabel = (id: CategoryId): string => labels[id]
