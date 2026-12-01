import { describe, expect, test } from 'vitest'
import type { Site } from '@/content/types'
import { missingLaunchInputs } from '@/lib/launch-gate'
import { securityHeaders } from '@/lib/security-headers'

const header = (list: { key: string; value: string }[], key: string) => list.find((h) => h.key === key)?.value
const policy = (dev: boolean, vercel: boolean) =>
  header(securityHeaders({ dev, vercel }), 'Content-Security-Policy')!

describe('securityHeaders', () => {
  test('sends the full set', () => {
    const headers = securityHeaders({ dev: false, vercel: true })
    expect(Object.fromEntries(headers.map((h) => [h.key, h.value]))).toMatchObject({
      'Strict-Transport-Security': 'max-age=63072000',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
      'Cross-Origin-Opener-Policy': 'same-origin',
    })
  })

  test('limits sources to this site', () => {
    for (const rule of [
      "default-src 'self'", "script-src 'self' 'unsafe-inline'", "object-src 'none'", "base-uri 'self'",
      "form-action 'self'", "frame-ancestors 'none'", "connect-src 'self'",
    ]) {
      expect(policy(false, true)).toContain(rule)
    }
  })

  test('allows eval only while developing', () => {
    expect(policy(true, false)).toContain("'unsafe-eval'")
    expect(policy(false, true)).not.toContain("'unsafe-eval'")
  })

  test('upgrades requests only on Vercel', () => {
    expect(policy(false, true)).toContain('upgrade-insecure-requests')
    expect(policy(false, false)).not.toContain('upgrade-insecure-requests')
  })
})

describe('missingLaunchInputs', () => {
  const site: Site = {
    name: 'InnovaStark Technologies',
    email: 'hello@fixture.test',
    socials: [],
    logo: { src: '/logo.svg', width: 1, height: 1 },
    controller: { legalName: 'Fixture Ltd', retention: 'Twelve months.' },
  }
  const env = {
    SITE_URL: 'https://fixture.test',
    RESEND_API_KEY: 'k',
    CONTACT_TO_EMAIL: 't@fixture.test',
    CONTACT_FROM_EMAIL: 'f@fixture.test',
  }

  test('is empty when everything is supplied', () => {
    expect(missingLaunchInputs(site, env)).toEqual([])
  })

  test.each(Object.keys(env))('names a missing %s', (key) => {
    expect(missingLaunchInputs(site, { ...env, [key]: '' })).toEqual([key])
  })

  test.each<[string, Site]>([
    ['site.email', { ...site, email: undefined }],
    ['site.logo', { ...site, logo: undefined }],
    ['site.controller.legalName', { ...site, controller: { legalName: '', retention: 'x' } }],
    ['site.controller.retention', { ...site, controller: { legalName: 'Fixture Ltd' } }],
  ])('names a missing %s', (name, incomplete) => {
    expect(missingLaunchInputs(incomplete, env)).toEqual([name])
  })
})
