import { describe, expect, test } from 'vitest'
import { isProduction } from '@/lib/env'
import { navItems } from '@/lib/nav'

describe('navItems', () => {
  test('hides Projects when there are none', () => {
    expect(navItems(0).map((item) => item.href)).toEqual(['/services', '/industries', '/about'])
  })

  test('shows Projects between Industries and About', () => {
    expect(navItems(1).map((item) => item.href)).toEqual(['/services', '/industries', '/projects', '/about'])
  })
})

describe('isProduction', () => {
  test('is true only on a Vercel production deployment', () => {
    expect(isProduction({ NODE_ENV: 'production', VERCEL_ENV: 'production' })).toBe(true)
    expect(isProduction({ NODE_ENV: 'production', VERCEL_ENV: 'preview' })).toBe(false)
    expect(isProduction({ NODE_ENV: 'production' })).toBe(false)
  })
})
