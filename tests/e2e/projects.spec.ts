import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { bannedClaims } from '../../src/lib/claims'
import { flagshipSlug, projectSlugs } from './projects-helper'

test.use({ contextOptions: { reducedMotion: 'reduce' } })

const slugs = projectSlugs()
const flagship = flagshipSlug()

test('an unknown project gives the not-found page', async ({ page }) => {
  const response = await page.goto('/projects/does-not-exist')
  expect(response?.status()).toBe(404)
  await expect(page.locator('h1')).toHaveText('We could not find that page')
})

async function mainText(page: Page) {
  return page.locator('main').innerText()
}

test.describe('project pages', () => {
  test.skip(slugs.length === 0, 'no projects yet')

  for (const slug of slugs) {
    test(`/projects/${slug} is sound`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 700 })
      const response = await page.goto(`/projects/${slug}`)
      expect(response?.status()).toBe(200)
      await expect(page.locator('h1')).toHaveCount(1)

      const result = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        clipped: [...document.querySelectorAll<HTMLElement>('main h1, main h2, main h3, main p, main li, main a')]
          .filter((el) => {
            const box = el.getBoundingClientRect()
            return box.left < 0 || box.right > document.documentElement.clientWidth + 1
          })
          .map((el) => el.textContent?.slice(0, 40)),
      }))
      expect(result).toEqual({ overflow: 0, clipped: [] })
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    })

    test(`/projects/${slug} describes itself for search and claims nothing banned`, async ({ page }) => {
      await page.goto(`/projects/${slug}`)

      const types: string[] = []
      for (const text of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        const data = JSON.parse(text)
        types.push(data['@type'])
        expect(text).not.toMatch(/aggregateRating|ratingValue|offers/)
      }
      expect(types).toContain('BreadcrumbList')
      expect(types.some((type) => ['SoftwareApplication', 'MobileApplication', 'CreativeWork'].includes(type))).toBe(true)

      const text = await mainText(page)
      for (const claim of bannedClaims.filter((claim) => !claim.slug || claim.slug === slug)) {
        expect(text, String(claim.pattern)).not.toMatch(claim.pattern)
      }

      const hasAppStoreLink = (await page.locator('a[href^="https://apps.apple.com/"]').count()) > 0
      if (!hasAppStoreLink) expect(text).not.toMatch(/app store/i)
      for (const link of await page.locator('main a[target="_blank"]').all()) {
        await expect(link).toHaveAttribute('rel', /noopener/)
      }
    })
  }

  test('the Projects page lists every project and links to its page', async ({ page }) => {
    await page.goto('/projects')
    for (const slug of slugs) await expect(page.locator(`main a[href="/projects/${slug}"]`).first()).toBeVisible()
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  })

  test('the category filter narrows the list', async ({ page }) => {
    await page.goto('/projects')
    await page.waitForLoadState('networkidle')
    const buttons = page.getByRole('group', { name: 'Filter by category' }).getByRole('button')
    test.skip((await buttons.count()) < 3, 'fewer than two categories in the grid')

    const before = await page.locator('main article').count()
    await buttons.nth(1).click()
    await expect(buttons.nth(1)).toHaveAttribute('aria-pressed', 'true')
    expect(await page.locator('main article').count()).toBeLessThan(before)
    await buttons.first().click()
    await expect(page.locator('main article')).toHaveCount(before)
  })

  test('the menu marks exactly one item on every project page', async ({ page }) => {
    for (const slug of slugs) {
      await page.setViewportSize({ width: 1280, height: 800 })
      await page.goto(`/projects/${slug}`)
      await expect(page.getByRole('banner').getByRole('navigation', { name: 'Main' }).locator('[aria-current]')).toHaveCount(1)
    }
  })
})

test.describe('the flagship product', () => {
  test.skip(!flagship, 'no flagship yet')

  test('its demo buttons open the contact form with the product topic', async ({ page }) => {
    await page.goto(`/projects/${flagship}`)
    const demo = page.locator('main a[href^="/contact?topic="]')
    expect(await demo.count()).toBeGreaterThanOrEqual(3)
    const topic = new URL((await demo.first().getAttribute('href'))!, 'http://x').searchParams.get('topic')!
    await demo.first().click()
    await expect(page).toHaveURL(/\/contact\?topic=/)
    await expect(page.getByLabel('Topic')).toHaveValue(topic)
  })

  test('the homepage and menu lead to it', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await expect(page.locator(`section[aria-labelledby="${flagship}-title"]`)).toBeAttached()
    const nav = page.getByRole('banner').getByRole('navigation', { name: 'Main' })
    await expect(nav.locator(`a[href="/projects/${flagship}"]`)).toBeVisible()
  })

  test('the HealthTech service page points at the product it powers', async ({ page }) => {
    await page.goto('/services/healthtech')
    await expect(page.getByRole('main').locator(`a[href="/projects/${flagship}"]`)).toBeVisible()
  })

  test('the menu does not overflow at tablet width', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 900 })
    await page.goto('/')
    const header = await page.getByRole('banner').evaluate((el) => el.scrollWidth - el.clientWidth)
    expect(header).toBeLessThanOrEqual(0)
  })
})

test.describe('the Menorah', () => {
  test.skip(!slugs.includes('the-menorah'), 'not added yet')

  test('links the real Play Store listing and shows no App Store button', async ({ page }) => {
    await page.goto('/projects/the-menorah')
    await expect(
      page.locator('a[href="https://play.google.com/store/apps/details?id=com.snr_roko.the_menorah"]'),
    ).toHaveCount(1)
    await expect(page.getByText('iOS version in preparation.')).toBeVisible()
    await expect(page.locator('a[href^="https://apps.apple.com/"]')).toHaveCount(0)
  })
})
