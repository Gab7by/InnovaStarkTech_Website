import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import { FeaturedProjects } from '@/components/sections/featured-projects'
import { ProjectCard } from '@/components/sections/project-card'
import { fixtureProduct, fixtureProject } from '../fixtures/projects'

const named = (name: string, featured?: boolean) => fixtureProject({ slug: name.toLowerCase(), name, featured })
const render = (projects: ReturnType<typeof named>[]) => renderToStaticMarkup(<FeaturedProjects projects={projects} />)

describe('FeaturedProjects', () => {
  test('renders nothing when there are no projects', () => {
    expect(render([])).toBe('')
  })

  test('shows a project with its screenshot description and link', () => {
    const html = render([named('Alpha')])
    expect(html).toContain('Alpha')
    expect(html).toContain('alt="Fixture dashboard screen"')
    expect(html).toContain('href="https://fixture.test"')
  })

  test('shows the first two when none is flagged', () => {
    const html = render([named('Alpha'), named('Bravo'), named('Charlie')])
    expect(html).toContain('Alpha')
    expect(html).toContain('Bravo')
    expect(html).not.toContain('Charlie')
  })

  test('shows only flagged projects when any are flagged', () => {
    const html = render([named('Alpha'), named('Bravo'), named('Charlie', true)])
    expect(html).toContain('Charlie')
    expect(html).not.toContain('Alpha')
  })
})

describe('FeaturedProjects and the flagship', () => {
  test('leave the flagship to its own section', () => {
    const html = render([fixtureProduct({ featured: true }), named('Alpha', true)])
    expect(html).toContain('Alpha')
    expect(html).not.toContain('Fixture Lab')
  })

  test('render nothing when only the flagship exists', () => {
    expect(render([fixtureProduct()])).toBe('')
  })
})

describe('ProjectCard', () => {
  test('shows its category and a link to its own page', () => {
    const html = renderToStaticMarkup(<ProjectCard project={fixtureProject()} />)
    expect(html).toContain('Web Applications')
    expect(html).toContain('href="/projects/fixture-one"')
    expect(html).toContain('View project')
  })

  test('is one article, with a name that can wrap', () => {
    const html = renderToStaticMarkup(<ProjectCard project={fixtureProject()} />)
    expect(html.match(/<article/g)).toHaveLength(1)
    expect(html).toMatch(/<h3[^>]*break-words/)
  })

  test('adds the description and every screenshot only when detailed', () => {
    const base = fixtureProject()
    const project = fixtureProject({
      screenshots: [base.screenshots[0], { ...base.screenshots[0], alt: 'Second fixture screen', device: 'mobile' }],
    })
    const brief = renderToStaticMarkup(<ProjectCard project={project} />)
    const detailed = renderToStaticMarkup(<ProjectCard project={project} detailed />)
    expect(brief).not.toContain(project.description)
    expect(brief).not.toContain('Second fixture screen')
    expect(detailed).toContain(project.description)
    expect(detailed).toContain('Second fixture screen')
  })
})
