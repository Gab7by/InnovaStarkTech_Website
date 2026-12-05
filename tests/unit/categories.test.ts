import { describe, expect, test } from 'vitest'
import { categories, categoryLabel } from '@/content/categories'

describe('categories', () => {
  test('are the seven approved ones, in order', () => {
    expect(categories.map((category) => category.label)).toEqual([
      'Web Applications',
      'Mobile Applications',
      'SaaS Products',
      'Healthcare Technology',
      'E-commerce Solutions',
      'Business Management Systems',
      'Other Digital Solutions',
    ])
  })

  test('each id has one label', () => {
    expect(new Set(categories.map((category) => category.id)).size).toBe(7)
    for (const category of categories) expect(categoryLabel(category.id)).toBe(category.label)
  })
})
