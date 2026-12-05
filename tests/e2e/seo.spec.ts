import { expect, test } from '@playwright/test'
import { services } from '../../src/content/services'
import { projectSlugs } from './projects-helper'

const routes = [
  '/',
  '/about',
  '/services',
  ...services.map((service) => `/services/${service.slug}`),
  '/industries',
  '/projects',
  ...projectSlugs().map((slug) => `/projects/${slug}`),
  '/contact',
  '/privacy',
]

test.skip(({ browserName }) => browserName !== 'chromium', 'page metadata does not depend on the browser')

test('every page has its own title, description, canonical address and share image', async ({ page, request }) => {
  const titles = new Set<string>()
  const descriptions = new Set<string>()

  for (const route of routes) {
    await page.goto(route)
    titles.add(await page.title())
    descriptions.add((await page.locator('meta[name="description"]').getAttribute('content'))!)
    const canonical = page.locator('link[rel="canonical"]')
    await expect(canonical).toHaveCount(1)
    expect(new URL((await canonical.getAttribute('href'))!).pathname, route).toBe(route)
    const image = (await page.locator('meta[property="og:image"]').first().getAttribute('content'))!
    expect((await request.get(new URL(image).pathname)).headers()['content-type'], route).toBe('image/png')
    for (const text of await page.locator('script[type="application/ld+json"]').allTextContents()) {
      expect(JSON.parse(text)['@context']).toBe('https://schema.org')
    }
  }

  expect(titles.size).toBe(routes.length)
  expect(descriptions.size).toBe(routes.length)
})

test('service pages carry service and breadcrumb data', async ({ page }) => {
  await page.goto('/services/healthtech')
  const types = (await page.locator('script[type="application/ld+json"]').allTextContents()).map(
    (text) => JSON.parse(text)['@type'],
  )
  expect(types.sort()).toEqual(['BreadcrumbList', 'Organization', 'Service'])
})

test('a preview build asks search engines to stay away', async ({ page, request }) => {
  await page.goto('/')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /')
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/services/agritech')
  const slugs = projectSlugs()
  if (slugs.length === 0) expect(sitemap).not.toContain('/projects')
  for (const slug of slugs) expect(sitemap).toContain(`/projects/${slug}`)
  expect((await request.get('/icon.svg')).status()).toBe(200)
})
