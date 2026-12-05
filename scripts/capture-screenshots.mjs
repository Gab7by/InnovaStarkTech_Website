/* global document, window -- used inside page.evaluate, which runs in the browser */
// Captures public screenshots of a project's live site into .captures/<slug>/ (git-ignored).
//   npm run capture -- miss-betty-imports
// Rules: logged-out public pages only, nothing is clicked or submitted, no cookies or storage are
// kept, and the ClinisLab application (app.clinislab.com) is never opened.
import { mkdirSync, readFileSync } from 'node:fs'
import { chromium } from '@playwright/test'

const slug = process.argv[2]
const targets = JSON.parse(readFileSync(new URL('./capture-targets.json', import.meta.url), 'utf8'))

if (!slug || !targets[slug]) {
  console.error(`Usage: npm run capture -- <slug>. Known: ${Object.keys(targets).join(', ')}`)
  process.exit(1)
}

const viewports = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
}

const outDir = new URL(`../.captures/${slug}/`, import.meta.url)
mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch()
for (const target of targets[slug]) {
  const { hostname } = new URL(target.url)
  if (hostname.startsWith('app.')) throw new Error(`Refusing to open an application address: ${target.url}`)

  // A fresh context per page: no cookies, storage or login carries over.
  const base = viewports[target.viewport]
  // `height` crops the view, for example to leave out a row of goods that carry other companies' brands.
  const viewport = { ...base.viewport, height: target.height ?? base.viewport.height }
  const context = await browser.newContext({ ...base, viewport, reducedMotion: 'reduce', locale: 'en-GH' })
  const page = await context.newPage()
  const response = await page.goto(target.url, { waitUntil: 'networkidle', timeout: 45000 })
  if (!response || response.status() >= 400) console.warn(`  ! ${target.url} answered ${response?.status()}`)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(1500)
  if (target.scrollY) {
    // Past a seasonal banner, so the picture stays accurate for longer.
    await page.evaluate((y) => window.scrollTo(0, y), target.scrollY)
    await page.waitForTimeout(800)
  }

  const file = new URL(`${target.name}.png`, outDir)
  await page.screenshot({ path: file.pathname.slice(1).replaceAll('%20', ' ') })
  console.log(`captured ${slug}/${target.name} (${target.viewport})`)
  await context.close()
}
await browser.close()
