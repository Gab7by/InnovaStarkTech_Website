import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import { ProductDetail } from '@/components/sections/product-detail'
import { ProductFeature } from '@/components/sections/product-feature'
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

  test("links to the product's own plans and prices", () => {
    expect(html).toContain('href="https://fixture.test/pricing"')
    expect(html).toContain('See plans on the product site')
  })

  test("uses the product's own headings", () => {
    const other = renderToStaticMarkup(
      <ProductDetail
        project={fixtureProduct({
          product: { ...product.product!, capabilitiesHeading: 'What a clinic can do', closing: { heading: 'Try it', body: 'Ask us.' } },
        })}
      />,
    )
    expect(headings(other, 'h2')).toContain('What a clinic can do')
    expect(headings(other, 'h2')).toContain('Try it')
  })

  test('lists the steps in order', () => {
    expect(html).toMatch(/<ol[^>]*>.*Ask for a demo.*<\/ol>/s)
  })
})

describe('ProductFeature (homepage)', () => {
  const product = fixtureProduct()
  const html = renderToStaticMarkup(<ProductFeature project={product} />)

  test("uses the product's own words, not another product's", () => {
    const { teaser } = product.product!
    expect(headings(html, 'h2')).toEqual([teaser.heading])
    expect(html).toContain(teaser.lead)
    for (const highlight of teaser.highlights) expect(html).toContain(highlight)
  })

  test('takes its section id from the project, so another flagship gets its own', () => {
    expect(html).toContain('id="fixture-product-title"')
    expect(html).toContain('aria-labelledby="fixture-product-title"')
    const other = renderToStaticMarkup(<ProductFeature project={fixtureProduct({ slug: 'second-lab' })} />)
    expect(other).toContain('id="second-lab-title"')
  })

  test('leads to the demo request and to the product page', () => {
    expect(html).toContain('href="/contact?topic=clinislab-demo"')
    expect(html).toContain('href="/projects/fixture-product"')
  })

})
