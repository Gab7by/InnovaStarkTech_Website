import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { sectors } from '../../src/content/sectors'
import { services } from '../../src/content/services'

const routes = ['/about', '/services', '/industries', '/projects', ...services.map((service) => `/services/${service.slug}`)]
// Linked from every page but built in a later task.
const notBuiltYet = ['/contact', '/privacy']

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
  for (const link of [...links].filter((link) => !notBuiltYet.includes(link))) {
    expect((await request.get(link)).status(), link).toBeLessThan(400)
  }
})
