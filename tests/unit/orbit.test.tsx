import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import { AFRICA_PATH, AFRICA_VIEWBOX, GHANA_POINT } from '@/components/orbit/africa-path'
import { Orbit } from '@/components/orbit/orbit'

describe('Africa outline', () => {
  test('is small enough to inline', () => {
    expect(AFRICA_PATH.startsWith('M')).toBe(true)
    expect(AFRICA_PATH.length).toBeGreaterThan(500)
    expect(AFRICA_PATH.length).toBeLessThan(8000)
  })

  test('places Ghana in the west of the continent', () => {
    expect(GHANA_POINT.x).toBeGreaterThan(0)
    expect(GHANA_POINT.x).toBeLessThan(AFRICA_VIEWBOX.width / 2)
    expect(GHANA_POINT.y).toBeGreaterThan(AFRICA_VIEWBOX.height * 0.2)
    expect(GHANA_POINT.y).toBeLessThan(AFRICA_VIEWBOX.height * 0.6)
  })
})

describe('Orbit', () => {
  const hero = renderToStaticMarkup(<Orbit variant="hero" />)

  test('is decorative, light and free of filters', () => {
    expect(hero.length).toBeLessThan(12288)
    expect(hero).toContain('aria-hidden="true"')
    expect(hero).not.toContain('<filter')
    expect(hero.match(/<linearGradient/g)).toHaveLength(1)
  })

  test('shows the continent in the hero and 404, not in the band', () => {
    expect(hero).toContain(AFRICA_PATH)
    expect(renderToStaticMarkup(<Orbit variant="lost" />)).toContain(AFRICA_PATH)
    expect(renderToStaticMarkup(<Orbit variant="band" />)).not.toContain(AFRICA_PATH)
  })

  test('uses a different gradient id per variant so two can share a page', () => {
    const band = renderToStaticMarkup(<Orbit variant="band" />)
    const id = (markup: string) => markup.match(/<linearGradient id="([^"]+)"/)?.[1]
    expect(id(hero)).toBeDefined()
    expect(id(hero)).not.toBe(id(band))
  })
})
