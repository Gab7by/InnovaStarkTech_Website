import { describe, expect, test } from 'vitest'
import { services } from '@/content/services'
import { site } from '@/content/site'
import { breadcrumbLd, organizationLd, serialiseLd, serviceLd } from '@/lib/jsonld'
import { buildMetadata, isIndexable, sitemapEntries, siteUrl } from '@/lib/seo'

const base = 'https://fixture.test'

describe('siteUrl', () => {
  test('uses SITE_URL without a trailing slash, else the local address', () => {
    expect(siteUrl({ SITE_URL: 'https://fixture.test/' })).toBe(base)
    expect(siteUrl({})).toBe('http://localhost:3000')
  })
})

describe('isIndexable', () => {
  test('is true only in Vercel production, or when allowed for a local audit', () => {
    expect(isIndexable({ VERCEL_ENV: 'production', VERCEL: '1' })).toBe(true)
    expect(isIndexable({ VERCEL_ENV: 'preview', VERCEL: '1', SEO_ALLOW_INDEXING: '1' })).toBe(false)
    expect(isIndexable({ SEO_ALLOW_INDEXING: '1' })).toBe(true)
    expect(isIndexable({})).toBe(false)
  })
})

describe('buildMetadata', () => {
  const page = { title: 'Services', description: 'What we build.', path: '/services' }

  test('sets a canonical address and a share image', () => {
    const meta = buildMetadata(page, { VERCEL_ENV: 'production', VERCEL: '1' })
    expect(meta.alternates?.canonical).toBe('/services')
    expect(meta.openGraph).toMatchObject({ title: 'Services', url: '/services', locale: 'en_GH' })
    expect(JSON.stringify(meta.openGraph)).toContain('/opengraph-image')
    expect(meta.robots).toEqual({ index: true, follow: true })
  })

  test('keeps previews and unfinished pages out of search', () => {
    expect(buildMetadata(page, {}).robots).toEqual({ index: false, follow: true })
    expect(buildMetadata({ ...page, noindex: true }, { SEO_ALLOW_INDEXING: '1' }).robots).toEqual({
      index: false,
      follow: true,
    })
  })
})

describe('sitemapEntries', () => {
  const urls = (count: number) => sitemapEntries(count, base).map((entry) => entry.url)

  test('lists the twelve fixed pages and hides an empty projects page', () => {
    expect(urls(0)).toHaveLength(12)
    expect(urls(0)).toContain(`${base}/`)
    expect(urls(0)).toContain(`${base}/services/edtech`)
    expect(urls(0)).not.toContain(`${base}/projects`)
  })

  test('adds projects once there is one', () => {
    expect(urls(1)).toHaveLength(13)
    expect(urls(1)).toContain(`${base}/projects`)
  })
})

describe('structured data', () => {
  test('leaves out everything the company has not supplied', () => {
    const data = organizationLd({ name: site.name, socials: [] })
    expect(data).toEqual({ '@context': 'https://schema.org', '@type': 'Organization', name: site.name })
  })

  test('includes supplied details with absolute addresses', () => {
    const data = organizationLd({
      name: site.name,
      url: base,
      email: 'hello@fixture.test',
      socials: [{ label: 'LinkedIn', href: 'https://fixture.test/in' }],
      logo: { src: '/brand/logo.svg', width: 1, height: 1 },
    })
    expect(data).toMatchObject({
      url: base,
      logo: `${base}/brand/logo.svg`,
      email: 'hello@fixture.test',
      sameAs: ['https://fixture.test/in'],
    })
  })

  test('describes a service and its place in the site', () => {
    expect(serviceLd(services[0], base)).toMatchObject({ '@type': 'Service', url: `${base}/services/custom-software` })
    const trail = breadcrumbLd([{ name: 'Services', path: '/services' }], base)
    expect(trail).toMatchObject({ itemListElement: [{ position: 1, name: 'Services', item: `${base}/services` }] })
  })

  test('cannot break out of its script tag', () => {
    const output = serialiseLd({ a: '</script><script>' })
    expect(output).not.toContain('<')
    expect(output).toContain(String.fromCharCode(92) + 'u003c')
    expect(JSON.parse(output)).toEqual({ a: '</script><script>' })
  })
})
