import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { Footer } from '@/components/layout/footer'
import { arcHalf } from '@/components/orbit/arc-path'
import { Orbit } from '@/components/orbit/orbit'

afterEach(() => vi.unstubAllEnvs())

describe('closing band', () => {
  test('shows only the front sweep, like the logo, not a closed ring', () => {
    const band = renderToStaticMarkup(<Orbit variant="band" />)
    expect(band).toContain(arcHalf('front'))
    expect(band).not.toContain(arcHalf('back'))
    expect(renderToStaticMarkup(<Orbit variant="hero" />)).toContain(arcHalf('back'))
  })
})

describe('footer on the live site', () => {
  test('does not invite visitors to follow when there are no social links', () => {
    vi.stubEnv('VERCEL_ENV', 'production')
    const footer = renderToStaticMarkup(<Footer />)
    expect(footer).not.toContain('>Follow<')
    expect(footer).toContain('>Legal<')
  })

  test('leaves no blank list rows where details are missing', () => {
    vi.stubEnv('VERCEL_ENV', 'production')
    expect(renderToStaticMarkup(<Footer />)).not.toMatch(/<li[^>]*><\/li>/)
  })

  test('keeps the Follow column in previews, where gaps are marked', () => {
    expect(renderToStaticMarkup(<Footer />)).toContain('>Follow<')
  })
})
