import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import { ProductDetail } from '@/components/sections/product-detail'
import { ProductFeature } from '@/components/sections/product-feature'
import { home } from '@/content/home'
import { claimsIn } from '@/lib/claims'
import { fixtureProduct } from '../fixtures/projects'

const headings = (html: string, tag: string) =>
  [...html.matchAll(new RegExp(`<${tag}[^>]*>(.*?)</${tag}>`, 'g'))].map((match) => match[1].replace(/<[^>]+>/g, ''))

describe('ProductDetail', () => {
  const product = fixtureProduct()
  const html = renderToStaticMarkup(<ProductDetail project={product} />)

  test('has one page heading, the product name', () => {
    expect(headings(html, 'h1')).toEqual(['Fixture Lab'])
  })

  test('follows the product story, ending with the closing invitation', () => {
    expect(headings(html, 'h2')).toEqual([
      'What a lab can do',
      'See it',
      'Getting started',
      'One monthly fee',
      'Records',
      'See it working in your lab',
    ])
  })

  test('gives each capability group its own heading, summary and items', () => {
    expect(headings(html, 'h3')).toEqual(expect.arrayContaining(['Set-up', 'Results']))
    expect(html).toContain('Guided setup')
    expect(html).toContain('Working with results.')
  })

  test('sends every demo and sales button to the product contact topic', () => {
    expect(html.match(/href="\/contact\?topic=clinislab-demo"/g)!.length).toBeGreaterThanOrEqual(4)
    expect(html).toContain('Request a demo')
    expect(html).toContain('Contact sales')
    expect(html).toContain('Get started')
  })

  test('links out to the live product without a sign-in link', () => {
    expect(html).toContain('href="https://fixture.test"')
    expect(html).toContain('Explore')
    expect(html).not.toMatch(/sign in/i)
  })

  test('states pricing without any amounts', () => {
    const start = html.indexOf('One monthly fee</h2>')
    const pricing = html.slice(start, html.indexOf('Records</h2>')).replace(/<[^>]+>/g, ' ')
    expect(pricing).toContain('No setup fee')
    expect(pricing).toContain('Amounts are given on request.')
    expect(pricing).not.toMatch(/\d/)
  })

  test('lists the steps in order', () => {
    expect(html).toMatch(/<ol[^>]*>.*Ask for a demo.*<\/ol>/s)
  })
})

describe('ProductFeature (homepage)', () => {
  const html = renderToStaticMarkup(<ProductFeature project={fixtureProduct()} />)

  test('has its own labelled heading and four highlights', () => {
    expect(html).toContain('id="clinislab-title"')
    expect(headings(html, 'h2')).toEqual([home.product.heading])
    expect(home.product.highlights).toHaveLength(4)
    for (const highlight of home.product.highlights) expect(html).toContain(highlight)
  })

  test('leads to the demo request and to the product page', () => {
    expect(html).toContain('href="/contact?topic=clinislab-demo"')
    expect(html).toContain('href="/projects/fixture-product"')
  })

  test('says only what can be shown to be true', () => {
    const texts = [home.product.heading, home.product.lead, ...home.product.highlights]
    expect(claimsIn('clinislab', texts)).toEqual([])
  })
})
