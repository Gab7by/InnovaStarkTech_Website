import { describe, expect, test } from 'vitest'
import { isProduction } from '@/lib/env'
import { currentState, navItems } from '@/lib/nav'

describe('navItems', () => {
  test('hides Projects when there are none', () => {
    expect(navItems(0).map((item) => item.href)).toEqual(['/services', '/industries', '/about'])
  })

  test('shows Projects between Industries and About', () => {
    expect(navItems(1).map((item) => item.href)).toEqual(['/services', '/industries', '/projects', '/about'])
  })
})

describe('navItems with a flagship product', () => {
  const flagship = { name: 'ClinisLab', href: '/projects/clinislab' }

  test('adds the product after Projects', () => {
    expect(navItems(3, flagship).map((item) => item.href)).toEqual([
      '/services',
      '/industries',
      '/projects',
      '/projects/clinislab',
      '/about',
    ])
    expect(navItems(3, flagship).find((item) => item.href === '/projects/clinislab')?.label).toBe('ClinisLab')
  })

  test('shows nothing extra when there are no projects', () => {
    expect(navItems(0, flagship).map((item) => item.href)).toEqual(['/services', '/industries', '/about'])
  })

  test('keeps Projects from claiming the product page', () => {
    expect(navItems(3, flagship).find((item) => item.href === '/projects')?.excludes).toEqual(['/projects/clinislab'])
  })
})

describe('currentState', () => {
  const excludes = ['/projects/clinislab']

  test.each([
    ['/projects', '/projects', undefined, 'page'],
    ['/projects/clinislab', '/projects/clinislab', undefined, 'page'],
    ['/projects/clinislab', '/projects', excludes, undefined],
    ['/projects/clinislab/extra', '/projects', excludes, undefined],
    ['/projects/miss-betty-imports', '/projects', excludes, 'true'],
    ['/projects/clinislab-x', '/projects', excludes, 'true'],
    ['/services/agritech', '/services', undefined, 'true'],
    ['/', '/projects', excludes, undefined],
  ])('%s against %s', (pathname, href, skip, expected) => {
    expect(currentState(pathname, href, skip)).toBe(expected)
  })
})

describe('isProduction', () => {
  test('is true only on a Vercel production deployment', () => {
    expect(isProduction({ NODE_ENV: 'production', VERCEL_ENV: 'production' })).toBe(true)
    expect(isProduction({ NODE_ENV: 'production', VERCEL_ENV: 'preview' })).toBe(false)
    expect(isProduction({ NODE_ENV: 'production' })).toBe(false)
  })
})
