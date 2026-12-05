import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { about } from '../../src/content/about'
import { home } from '../../src/content/home'
import { sectors } from '../../src/content/sectors'
import { services } from '../../src/content/services'
import { flagshipSlug, gridCount } from './projects-helper'

test.use({ contextOptions: { reducedMotion: 'reduce' } })

test('shows the sections in the approved order', async ({ page }) => {
  await page.goto('/')
  const { headings } = home
  const flagship = flagshipSlug()
  // The flagship's heading is its own words (see its product page), so read it from the section.
  const productHeading = flagship
    ? await page.locator(`section[aria-labelledby="${flagship}-title"] h2`).innerText()
    : undefined
  await expect(page.locator('main h1')).toHaveCount(1)
  await expect(page.locator('main h2')).toHaveText([
    headings.intro,
    headings.services,
    headings.sectors,
    headings.why,
    ...(productHeading ? [productHeading] : []),
    ...(gridCount() > 0 ? [headings.projects] : []),
    headings.direction,
    headings.cta,
  ])
})

test('leads to every service and sector, and to contact', async ({ page }) => {
  await page.goto('/')
  const main = page.getByRole('main')
  for (const service of services) await expect(main.locator(`a[href="/services/${service.slug}"]`)).toHaveCount(1)
  for (const sector of sectors) await expect(main.locator(`a[href="/industries#${sector.id}"]`)).toHaveCount(1)
  await expect(main.locator('a[href="/contact"]')).toHaveCount(2)
  await expect(main.getByText(about.mission)).toBeVisible()
  await expect(main.getByText(about.vision)).toBeVisible()
})

test('fits a 320px screen without cutting text off', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/')
  const result = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    clipped: [...document.querySelectorAll<HTMLElement>('main h1, main h2, main h3, main p, main a')]
      .filter((el) => {
        const box = el.getBoundingClientRect()
        return box.left < 0 || box.right > document.documentElement.clientWidth || el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0
      })
      .map((el) => el.textContent),
  }))
  expect(result).toEqual({ overflow: 0, clipped: [] })
})

test.describe('with motion on', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } })

  test('scroll effects never fade text, wherever the page stops', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.reveal').first()).toBeAttached()
    const opacities = await page
      .locator('.reveal')
      .evaluateAll((all) => all.map((element) => getComputedStyle(element).opacity))
    expect(opacities.length).toBeGreaterThan(0)
    expect(opacities.filter((opacity) => opacity !== '1')).toEqual([])
  })
})

test('has no accessibility violations', async ({ page }) => {
  await page.goto('/')
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
})
