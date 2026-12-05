import { expect, test } from '@playwright/test'
import { services } from '../../src/content/services'

const routes = [
  '/',
  '/about',
  '/services',
  ...services.map((service) => `/services/${service.slug}`),
  '/industries',
  '/projects',
  '/contact',
  '/privacy',
]

test('security headers are sent', async ({ request }) => {
  const headers = (await request.get('/')).headers()
  expect(headers['content-security-policy']).toContain("default-src 'self'")
  expect(headers['strict-transport-security']).toBe('max-age=63072000')
  expect(headers['x-content-type-options']).toBe('nosniff')
  expect(headers['x-frame-options']).toBe('DENY')
  expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin')
  expect(headers['cross-origin-opener-policy']).toBe('same-origin')
  expect(headers['x-powered-by']).toBeUndefined()
})

test('no page breaks the content security policy or logs errors', async ({ page }) => {
  const errors: string[] = []
  // WebKit reports a link prefetch that is cut off by the next navigation as an "access control"
  // error. Policy violations are caught separately below, so only that exact case is ignored.
  const cancelledPrefetch = (text: string) => text.includes('_rsc=') && text.includes('due to access control checks')
  page.on('console', (message) => {
    if (message.type() === 'error' && !cancelledPrefetch(message.text())) {
      errors.push(`${page.url()} ${message.text()}`)
    }
  })
  page.on('pageerror', (error) => {
    if (!cancelledPrefetch(error.message)) errors.push(`${page.url()} ${error.message}`)
  })
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (event) =>
      console.error(`CSP blocked ${event.blockedURI} (${event.violatedDirective})`),
    )
  })

  for (const route of routes) {
    await page.goto(route)
    // Waits for link prefetches too, so a request that never finishes would show here.
    await page.waitForLoadState('networkidle')
  }

  expect(errors).toEqual([])
})
