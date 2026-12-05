import { describe, expect, test } from 'vitest'
import { services } from '@/content/services'
import { site } from '@/content/site'
import {
  breadcrumbLd,
  creativeWorkLd,
  mobileApplicationLd,
  organizationLd,
  projectLd,
  serialiseLd,
  serviceLd,
  softwareApplicationLd,
} from '@/lib/jsonld'
import { buildMetadata, isIndexable, sitemapEntries, siteUrl } from '@/lib/seo'
import { fixtureProduct, fixtureProject } from '../fixtures/projects'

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

describe('sitemap with project pages', () => {
  test('adds a page for each project after the projects list', () => {
    const urls = sitemapEntries(3, base, ['alpha', 'bravo', 'charlie']).map((entry) => entry.url)
    expect(urls).toHaveLength(16)
    expect(urls).toContain(`${base}/projects`)
    expect(urls).toContain(`${base}/projects/alpha`)
    expect(urls.indexOf(`${base}/projects/alpha`)).toBeGreaterThan(urls.indexOf(`${base}/projects`))
  })

  test('is unchanged without projects', () => {
    expect(sitemapEntries(0, base, [])).toHaveLength(12)
    expect(sitemapEntries(1, base)).toHaveLength(13)
  })
})

describe('project structured data', () => {
  const lab = fixtureProduct({
    slug: 'lab',
    links: [{ kind: 'visit', label: 'Explore', href: 'https://lab.fixture.test' }],
  })
  const app = fixtureProject({
    slug: 'app',
    ld: 'MobileApplication',
    categories: ['mobile-applications'],
    links: [{ kind: 'playstore', label: 'Get it', href: 'https://play.google.com/store/apps/details?id=fixture' }],
  })
  const shop = fixtureProject({ slug: 'shop', ld: 'CreativeWork' })

  test('describes a software product as a web application by the company', () => {
    expect(softwareApplicationLd(lab, base)).toMatchObject({
      '@type': 'SoftwareApplication',
      name: 'Fixture Lab',
      operatingSystem: 'Web',
      applicationCategory: 'HealthApplication',
      url: 'https://lab.fixture.test',
      author: { '@type': 'Organization' },
    })
  })

  test('describes a mobile app with its Play Store address', () => {
    expect(mobileApplicationLd(app, base)).toMatchObject({
      '@type': 'MobileApplication',
      operatingSystem: 'Android',
      downloadUrl: 'https://play.google.com/store/apps/details?id=fixture',
      url: `${base}/projects/app`,
    })
  })

  test('describes client work as a creative work with the company as creator', () => {
    expect(creativeWorkLd(shop, base)).toMatchObject({ '@type': 'CreativeWork', creator: { '@type': 'Organization' } })
  })

  test('picks the builder from the project', () => {
    expect(projectLd(lab, base)['@type']).toBe('SoftwareApplication')
    expect(projectLd(app, base)['@type']).toBe('MobileApplication')
    expect(projectLd(shop, base)['@type']).toBe('CreativeWork')
  })

  test('never claims ratings, prices or counts', () => {
    for (const project of [lab, app, shop]) {
      const json = serialiseLd(projectLd(project, base))
      expect(json).not.toMatch(/aggregateRating|ratingValue|ratingCount|offers|price/i)
    }
  })

  test('uses only secure addresses', () => {
    for (const project of [lab, app, shop]) {
      const urls = serialiseLd(projectLd(project, base)).match(/https?:\/\/[^"]+/g) ?? []
      expect(urls.length).toBeGreaterThan(0)
      for (const url of urls) expect(url.startsWith('https://')).toBe(true)
    }
  })
})
