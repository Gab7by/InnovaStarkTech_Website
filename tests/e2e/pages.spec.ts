import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { sectors } from '../../src/content/sectors'
import { services } from '../../src/content/services'

const routes = ['/about', '/services', '/industries', '/projects', '/contact', '/privacy', ...services.map((service) => `/services/${service.slug}`)]

test.use({ contextOptions: { reducedMotion: 'reduce' } })

for (const route of routes) {
  test(`${route} loads with one heading, fits 320px and passes axe`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 })
    const response = await page.goto(route)
    expect(response?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveCount(1)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBe(0)
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  })
}

test('each service page asks about that service', async ({ page }) => {
  for (const service of services) {
    await page.goto(`/services/${service.slug}`)
    await expect(page.locator('h1')).toHaveText(service.title)
    await expect(page.locator(`main a[href="/contact?topic=${service.slug}"]`).first()).toBeVisible()
    for (const problem of service.problems) await expect(page.getByText(problem)).toBeVisible()
  }
})

test('each sector has an anchored section', async ({ page }) => {
  await page.goto('/industries')
  for (const sector of sectors) await expect(page.locator(`section#${sector.id} h2`)).toHaveText(sector.name)
})

test('unknown pages show a helpful 404', async ({ page }) => {
  for (const route of ['/services/nope', '/nowhere']) {
    const response = await page.goto(route)
    expect(response?.status()).toBe(404)
    await expect(page.locator('h1')).toHaveText('We could not find that page')
    await expect(page.locator('main a[href="/"]')).toBeVisible()
  }
})

test('every internal link resolves', async ({ page, request }) => {
  const links = new Set<string>()
  for (const route of ['/', ...routes]) {
    await page.goto(route)
    for (const href of await page.locator('a[href^="/"]').evaluateAll((all) => all.map((a) => a.getAttribute('href')!))) {
      links.add(href.split(/[?#]/)[0])
    }
  }
  expect(links.size).toBeGreaterThan(8)
  for (const link of links) {
    expect((await request.get(link)).status(), link).toBeLessThan(400)
  }
})

test('the privacy notice covers what Act 843 asks for', async ({ page }) => {
  await page.goto('/privacy')
  await expect(page.locator('main h2')).toHaveText([
    'Who we are',
    'What we collect',
    'Why we use it',
    'Who processes it',
    'Transfers outside Ghana',
    'How long we keep it',
    'Your rights',
    'Complaints',
  ])
  await expect(page.getByRole('main')).toContainText('Data Protection Act, 2012 (Act 843)')
  // Retention is not only about our inbox: the delivery services hold copies too.
  await expect(page.getByRole('main')).toContainText('keep their own copies and records')
})
