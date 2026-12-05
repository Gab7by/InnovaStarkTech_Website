import { describe, expect, test } from 'vitest'
import { categoriesInUse, filterByCategory, flagshipOf, gridProjects, navFlagship } from '@/lib/projects'
import { fixtureProduct, fixtureProject } from '../fixtures/projects'

describe('flagshipOf', () => {
  test('finds the flagged project, or nothing', () => {
    const product = fixtureProduct()
    expect(flagshipOf([fixtureProject(), product])).toBe(product)
    expect(flagshipOf([fixtureProject()])).toBeUndefined()
    expect(flagshipOf([])).toBeUndefined()
  })
})

describe('navFlagship', () => {
  test('names the menu link after the product and points at its page', () => {
    expect(navFlagship([fixtureProject(), fixtureProduct()])).toEqual({
      name: 'Fixture Lab',
      href: '/projects/fixture-product',
    })
    expect(navFlagship([fixtureProject()])).toBeUndefined()
  })
})

describe('project lists', () => {
  const alpha = fixtureProject({ slug: 'alpha', categories: ['web-applications'] })
  const bravo = fixtureProject({ slug: 'bravo', categories: ['mobile-applications', 'web-applications'] })
  const charlie = fixtureProject({ slug: 'charlie', categories: ['ecommerce-solutions'] })
  const flagship = fixtureProduct({ slug: 'lab', categories: ['saas-products'] })

  test('the grid leaves out the flagship and keeps the order', () => {
    expect(gridProjects([alpha, flagship, bravo]).map((project) => project.slug)).toEqual(['alpha', 'bravo'])
  })

  test('only categories in use are offered, in the approved order', () => {
    expect(categoriesInUse([charlie, alpha, bravo, flagship]).map((category) => category.id)).toEqual([
      'web-applications',
      'mobile-applications',
      'ecommerce-solutions',
    ])
    expect(categoriesInUse([])).toEqual([])
  })

  test('filtering by a category keeps projects that list it among several', () => {
    const list = [alpha, bravo, charlie]
    expect(filterByCategory(list, 'all')).toEqual(list)
    expect(filterByCategory(list, 'web-applications').map((project) => project.slug)).toEqual(['alpha', 'bravo'])
    expect(filterByCategory(list, 'mobile-applications').map((project) => project.slug)).toEqual(['bravo'])
    expect(filterByCategory(list, 'saas-products')).toEqual([])
  })
})
