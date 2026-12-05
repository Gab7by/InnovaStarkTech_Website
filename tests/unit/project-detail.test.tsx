import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import { ProjectDetail } from '@/components/sections/project-detail'
import { fixtureProject } from '../fixtures/projects'

const headings = (html: string, tag: string) =>
  [...html.matchAll(new RegExp(`<${tag}[^>]*>(.*?)</${tag}>`, 'g'))].map((match) => match[1].replace(/<[^>]+>/g, ''))

describe('ProjectDetail', () => {
  const project = fixtureProject({
    links: [
      { kind: 'playstore', label: 'Download on Google Play', href: 'https://play.google.com/store/apps/details?id=x' },
    ],
  })
  const base = fixtureProject()
  const second = { ...base.screenshots[0], alt: 'Second screen', caption: 'The orders page' }
  const withScreens = fixtureProject({ ...project, screenshots: [base.screenshots[0], second] })
  const html = renderToStaticMarkup(<ProjectDetail project={withScreens} />)

  test('has one page heading, the project name', () => {
    expect(headings(html, 'h1')).toEqual(['Fixture Product'])
  })

  test('tells the story in order, with the closing call to action last', () => {
    expect(headings(html, 'h2')).toEqual([
      'The problem',
      'What we built',
      'Key features',
      'Screens',
      'Have a problem worth solving?',
    ])
  })

  test('adds Built with only when technologies are given', () => {
    const withTech = renderToStaticMarkup(<ProjectDetail project={fixtureProject({ technologies: ['PostgreSQL'] })} />)
    expect(headings(withTech, 'h2')).toContain('Built with')
    expect(withTech).toContain('PostgreSQL')
  })

  test('shows the problem, solution, contribution and every feature', () => {
    for (const text of [project.problem, project.solution, project.contribution, ...project.features]) {
      expect(html).toContain(text)
    }
  })

  test('shows a caption under a screenshot that has one', () => {
    expect(html).toContain('<figcaption')
    expect(html).toContain('The orders page')
  })

  test('leaves out the screens section when there is only the opening image', () => {
    const single = renderToStaticMarkup(<ProjectDetail project={project} />)
    expect(headings(single, 'h2')).not.toContain('Screens')
  })

  test('names its category and links the related service', () => {
    expect(html).toContain('Web Applications')
    expect(html).toContain('href="/services/healthtech"')
  })

  test('never offers an App Store button without a link', () => {
    expect(html).not.toMatch(/app store/i)
  })

  test('lets very long names and features wrap', () => {
    const long = fixtureProject({ name: 'N'.repeat(60), features: ['F'.repeat(80)] })
    const longHtml = renderToStaticMarkup(<ProjectDetail project={long} />)
    expect(longHtml).toMatch(/<h1[^>]*break-words/)
    expect(longHtml).toMatch(/<li[^>]*break-words[^>]*>F{80}/)
  })
})
