import { describe, expect, test } from 'vitest'
import { bannedClaims, claimsIn } from '@/lib/claims'

describe('banned claims', () => {
  test.each([
    ['clinislab', '34 of 34 features are available'],
    ['clinislab', 'Fully accredited laboratories'],
    ['clinislab', 'Built to ISO 15189'],
    ['clinislab', 'HIPAA ready'],
    ['clinislab', 'GDPR compliant'],
    ['clinislab', 'A certified system'],
    ['clinislab', 'Patient data is never sold'],
    ['clinislab', 'An independent penetration test is done'],
    ['clinislab', 'Regular restore drills'],
    ['clinislab', 'Trusted by labs across Ghana'],
    ['clinislab', 'A testimonial from a lab'],
    ['clinislab', 'From GH₵ 250 a month'],
    ['clinislab', 'Plans start at GHS 300'],
    ['clinislab', 'Watch the demo video'],
    ['clinislab', 'Sign in to your lab'],
    ['the-menorah', 'Powered like Podbean'],
    ['the-menorah', 'Messages are encrypted'],
    ['the-menorah', 'A secure place to listen'],
    ['the-menorah', 'Over 500 downloads'],
    ['the-menorah', 'A 4.9 rating on Google Play'],
    ['the-menorah', 'Download on the App Store'],
    ['miss-betty-imports', 'A wholesale importer'],
    ['miss-betty-imports', 'Over 800 products in stock'],
    ['miss-betty-imports', 'Built on Shopify'],
    ['miss-betty-imports', 'Built with React'],
  ])('rejects %s: "%s"', (slug, text) => {
    expect(claimsIn(slug, [text])).not.toEqual([])
  })

  test.each([
    ['clinislab', 'Two-factor sign-in and a tamper-evident audit log'],
    ['clinislab', 'One monthly fee per lab, priced in cedis'],
    ['the-menorah', 'Members follow the conversation and react to messages'],
    ['the-menorah', 'Download on Google Play'],
    ['miss-betty-imports', 'Browse in-stock goods in categories'],
  ])('allows %s: "%s"', (slug, text) => {
    expect(claimsIn(slug, [text])).toEqual([])
  })

  test('project-specific rules do not fire on other projects', () => {
    expect(claimsIn('another-client', ['A wholesale importer built on React'])).toEqual([])
    expect(claimsIn('another-client', ['Messages are secure'])).toEqual([])
  })

  test('every rule explains itself', () => {
    for (const claim of bannedClaims) expect(claim.reason.length).toBeGreaterThan(5)
  })
})
