import { projectSlugs } from './projects-helper'
import { expect, test } from '@playwright/test'

test.use({ contextOptions: { reducedMotion: 'reduce' } })

test.describe('on a wide screen', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('the menu marks the page you are on, including pages beneath it', async ({ page }) => {
    const nav = page.getByRole('banner').getByRole('navigation', { name: 'Main' })
    await page.goto('/about')
    await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page')
    await expect(nav.locator('[aria-current]')).toHaveCount(1)
    await page.goto('/services/agritech')
    await expect(nav.getByRole('link', { name: 'Services' })).toHaveAttribute('aria-current', 'true')
    await page.goto('/')
    await expect(nav.locator('[aria-current]')).toHaveCount(0)
  })
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('the open menu marks the current page', async ({ page }) => {
    await page.goto('/industries')
    await page.getByRole('button', { name: 'Menu' }).click()
    await expect(page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name: 'Industries' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  test('rows that open a page say so without needing a pointer', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('main').getByText('See what we can build')).toHaveCount(4)
    await expect(page.getByRole('main').getByText('See what we can build').first()).toBeVisible()
    await page.goto('/services')
    await expect(page.getByRole('main').getByText('See how we help')).toHaveCount(6)
    await expect(page.getByRole('main').getByText('See how we help').first()).toBeVisible()
  })
})

test('neighbouring sections on the same background share one gap, not two', async ({ page }) => {
  await page.goto('/')
  const paddingTop = (id: string) =>
    page.locator(`section[aria-labelledby="${id}"]`).evaluate((el) => getComputedStyle(el).paddingTop)
  expect(await paddingTop('sectors-title')).toBe('0px')
  expect(await paddingTop('why-title')).toBe('0px')
  // A change of background still gets its own breathing room.
  expect(await paddingTop('cta-title')).not.toBe('0px')
  await page.goto('/about')
  expect(await paddingTop('philosophy-title')).not.toBe('0px')
  expect(await paddingTop('direction-title')).not.toBe('0px')
  expect(await paddingTop('values-title')).toBe('0px')
})

test.describe('project pages', () => {
  const slugs = projectSlugs()
  test.skip(slugs.length === 0, 'no projects yet')

  for (const slug of slugs) {
    test(`the menu marks exactly one item on /projects/${slug}`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 800 })
      await page.goto(`/projects/${slug}`)
      await expect(page.getByRole('banner').getByRole('navigation', { name: 'Main' }).locator('[aria-current]')).toHaveCount(1)

      await page.setViewportSize({ width: 390, height: 844 })
      await page.getByRole('button', { name: 'Menu' }).click()
      await expect(page.getByRole('dialog', { name: 'Menu' }).locator('[aria-current]')).toHaveCount(1)
    })
  }
})
