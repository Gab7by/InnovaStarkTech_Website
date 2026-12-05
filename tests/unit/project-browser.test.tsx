import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import { LeadProject } from '@/components/sections/lead-project'
import { MorePanel } from '@/components/sections/more-panel'
import { ProjectBrowser } from '@/components/sections/project-browser'
import { fixtureProduct, fixtureProject } from '../fixtures/projects'

const primaryButtons = (html: string) =>
  [...html.matchAll(/class="([^"]*)"/g)].filter((match) => match[1].split(' ').includes('bg-orange')).length

const many = (count: number) =>
  Array.from({ length: count }, (_, i) =>
    fixtureProject({
      slug: `p${i}`,
      name: `Project ${i}`,
      categories: i % 2 ? ['web-applications'] : ['mobile-applications'],
    }),
  )

describe('ProjectBrowser', () => {
  test('shows every card and no filter buttons before the page is interactive', () => {
    const html = renderToStaticMarkup(<ProjectBrowser projects={many(4)} />)
    expect(html.match(/<article/g)).toHaveLength(4)
    expect(html).not.toContain('aria-pressed')
  })

  test('links each card to its own page', () => {
    const html = renderToStaticMarkup(<ProjectBrowser projects={many(2)} />)
    expect(html).toContain('href="/projects/p0"')
    expect(html).toContain('href="/projects/p1"')
  })

  test('shows the more-on-the-way panel below six projects, and not at six', () => {
    expect(renderToStaticMarkup(<ProjectBrowser projects={many(3)} />)).toContain('More on the way')
    expect(renderToStaticMarkup(<ProjectBrowser projects={many(6)} />)).not.toContain('More on the way')
  })

  test('names cards h2 or h3 to match the page outline', () => {
    expect(renderToStaticMarkup(<ProjectBrowser projects={many(1)} heading="h2" />)).toMatch(/<h2[^>]*>Project 0/)
    expect(renderToStaticMarkup(<ProjectBrowser projects={many(1)} />)).toMatch(/<h3[^>]*>Project 0/)
  })
})

describe('MorePanel', () => {
  test('is honest and invites a conversation, naming no projects', () => {
    const html = renderToStaticMarkup(<MorePanel />)
    expect(html).toContain('More on the way')
    expect(html).toContain('href="/contact"')
    expect(html).not.toMatch(/in development/i)
  })
})

describe('LeadProject', () => {
  const html = renderToStaticMarkup(<LeadProject project={fixtureProduct()} />)

  test('labels the product, names it and offers the demo first', () => {
    expect(html).toContain('Our product')
    expect(html).toMatch(/<h2[^>]*>Fixture Lab/)
    expect(html).toContain('href="/contact?topic=clinislab-demo"')
    expect(html).toContain('href="/projects/fixture-product"')
    expect(html).toContain('href="https://fixture.test"')
  })

  test('makes the demo button the only orange one', () => {
    expect(primaryButtons(html)).toBe(1)
  })
})
