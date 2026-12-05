import { describe, expect, test } from 'vitest'
import { flagshipOf, navFlagship } from '@/lib/projects'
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
