import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

// The test server uses a fake mail transport (see playwright.config.ts); "[fail]" makes it fail.
const message = 'We need help managing laboratory results at our clinic.'

async function fill(page: Page, text = message) {
  await page.getByLabel('Your name').fill('Ama Mensah')
  await page.getByLabel('Email address').fill('ama@fixture.test')
  await page.getByLabel('Your message').fill(text)
  await page.getByRole('checkbox').check()
}

const status = (page: Page) => page.locator('#enquiry-status')

test.use({ contextOptions: { reducedMotion: 'reduce' } })

test('can be completed with the keyboard alone', async ({ page }) => {
  const tab = 'Tab'
  await page.goto('/contact')
  await page.getByLabel('Your name').focus()
  await page.keyboard.type('Ama Mensah')
  await page.keyboard.press(tab)
  await page.keyboard.type('ama@fixture.test')
  await page.keyboard.press(tab) // phone
  await page.keyboard.press(tab) // organisation
  await page.keyboard.press(tab) // topic
  await page.keyboard.press(tab)
  await page.keyboard.type(message)
  await page.keyboard.press(tab)
  await page.keyboard.press('Space')
  // WebKit leaves links out of the tab order by default, so the privacy link may or may not be a stop.
  const send = page.getByRole('button', { name: 'Send enquiry' })
  await page.keyboard.press(tab)
  if (!(await send.evaluate((el) => el === document.activeElement))) await page.keyboard.press(tab)
  await expect(send).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(status(page)).toContainText('Your enquiry has been sent')
  await expect(status(page)).toBeFocused()
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('still sends an enquiry', async ({ page }) => {
    await page.goto('/contact')
    await fill(page)
    await page.getByRole('button', { name: 'Send enquiry' }).click()
    await expect(status(page)).toContainText('Your enquiry has been sent')
  })
})

test('keeps the typed message when sending fails', async ({ page }) => {
  await page.goto('/contact')
  await fill(page, `[fail] ${message}`)
  await page.getByLabel('Topic').selectOption('edtech')
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(status(page)).toContainText('Your enquiry was not sent')
  await expect(status(page).getByRole('link', { name: 'other ways to reach us' })).toBeVisible()
  await expect(page.getByLabel('Your message')).toHaveValue(`[fail] ${message}`)
  await expect(page.getByLabel('Your name')).toHaveValue('Ama Mensah')
  await expect(page.getByLabel('Topic')).toHaveValue('edtech')
  await expect(page.getByRole('checkbox')).toBeChecked()
})

test('keeps the typed message when the connection drops', async ({ page }) => {
  await page.goto('/contact')
  // Wait until the page is interactive, so the submission goes through the browser script.
  await page.waitForLoadState('networkidle')
  await fill(page)
  await page.getByLabel('Topic').selectOption('agritech')
  await page.route('**/contact*', (route) =>
    route.request().method() === 'POST' ? route.abort('internetdisconnected') : route.continue(),
  )
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(status(page)).toContainText('Your enquiry was not sent')
  await expect(page.locator('h1')).toHaveText('Contact us')
  await expect(page.getByLabel('Your message')).toHaveValue(message)
  await expect(page.getByLabel('Topic')).toHaveValue('agritech')
  await expect(page.getByRole('checkbox')).toBeChecked()

  // Once the connection returns, the same form sends.
  await page.unroute('**/contact*')
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(status(page)).toContainText('Your enquiry has been sent')
})

test('shows server errors beside the field', async ({ page }) => {
  await page.goto('/contact')
  await fill(page, 'Too short')
  await page.locator('form').evaluate((form: HTMLFormElement) => (form.noValidate = true))
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(status(page)).toContainText('Please check the highlighted fields')
  await expect(page.getByLabel('Your message')).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByLabel('Your message')).toHaveAccessibleDescription(/at least 20 characters/)
  await expect(page.getByLabel('Your message')).toHaveValue('Too short')
})

test('chooses the topic from the address, ignoring unknown ones', async ({ page }) => {
  await page.goto('/contact?topic=agritech')
  await expect(page.getByLabel('Topic')).toHaveValue('agritech')
  await page.goto('/contact?topic=clinislab-demo')
  await expect(page.getByLabel('Topic')).toHaveValue('clinislab-demo')
  await page.goto('/contact?topic=nonsense')
  await expect(page.getByLabel('Topic')).toHaveValue('other')
  await page.goto('/services/healthtech')
  await page.getByRole('main').getByRole('link', { name: 'Talk to us about this' }).click()
  await expect(page.getByLabel('Topic')).toHaveValue('healthtech')
})

test('has no accessibility violations, fits 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/contact')
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth),
  ).toBe(0)
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
})
