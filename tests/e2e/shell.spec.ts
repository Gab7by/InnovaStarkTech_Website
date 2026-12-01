import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('does not scroll sideways at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/')
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)

  // The hero clips its oversized orbit, so also prove that no text or button is cut off.
  const clipped = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('main h1, main h1 span, main p, main a')]
      .filter((el) => {
        const box = el.getBoundingClientRect()
        return box.left < 0 || box.right > document.documentElement.clientWidth || el.scrollWidth > box.width + 1
      })
      .map((el) => el.textContent),
  )
  expect(clipped).toEqual([])
})

test('the hero headline is the one page heading', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    "We don't just build software. We solve real problems.",
  )
})

test('has no accessibility violations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
})

test.describe('on a small screen without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 360, height: 740 } })

  test('the menu button reveals the navigation', async ({ page }) => {
    await page.goto('/')
    const menu = page.getByRole('dialog', { name: 'Menu' })
    await expect(menu).toBeHidden()
    await page.getByRole('button', { name: 'Menu' }).click()
    await expect(menu.getByRole('link', { name: 'Services' })).toBeVisible()
    await menu.getByRole('button', { name: 'Close' }).click()
    await expect(menu).toBeHidden()
  })
})

test.describe('on a small screen', () => {
  test.use({ viewport: { width: 360, height: 740 } })

  test('the menu closes after choosing a page', async ({ page }) => {
    await page.goto('/')
    const menu = page.getByRole('dialog', { name: 'Menu' })
    await page.getByRole('button', { name: 'Menu' }).click()
    await menu.getByRole('link', { name: 'About' }).click()
    await expect(page).toHaveURL(/\/about$/)
    await expect(menu).toBeHidden()
  })

  test('menu controls are at least 44px tall', async ({ page }) => {
    await page.goto('/')
    const button = page.getByRole('button', { name: 'Menu' })
    expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44)
    await button.click()
    for (const link of await page.getByRole('dialog', { name: 'Menu' }).getByRole('link').all()) {
      expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44)
    }
  })
})

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test('the page is still', async ({ page }) => {
    await page.goto('/')
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
  })
})

test('load animations finish within five seconds', async ({ page }) => {
  await page.goto('/')
  const ends = await page.evaluate(() =>
    document
      .getAnimations()
      .filter((animation) => animation.timeline === document.timeline)
      .map((animation) => Number(animation.effect!.getComputedTiming().endTime)),
  )
  expect(ends.length).toBeGreaterThan(0)
  expect(Math.max(...ends)).toBeLessThanOrEqual(5000)
})

test('the header turns frosted after scrolling, where the browser supports it', async ({ page }) => {
  await page.goto('/')
  const supported = await page.evaluate(() => CSS.supports('animation-timeline', 'scroll()'))
  test.skip(!supported, 'scroll-driven animations are not supported here')
  const background = () => page.locator('.site-header').evaluate((el) => getComputedStyle(el).backgroundColor)
  const atTop = await background()
  await page.mouse.wheel(0, 600)
  await expect.poll(background).not.toBe(atTop)
})
