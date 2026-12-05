import { describe, expect, test } from 'vitest'
import { about } from '@/content/about'
import { home } from '@/content/home'
import { pages } from '@/content/pages'
import { sectors } from '@/content/sectors'
import { services } from '@/content/services'
import { approvalSections, renderApproval } from '@/lib/approval'
import { fixtureProduct, fixtureProject } from '../fixtures/projects'

const content = (projects = [fixtureProject(), fixtureProduct()]) => ({ home, pages, about, services, sectors, projects })
const lines = (title: string, projects?: ReturnType<typeof content>['projects']) =>
  approvalSections(content(projects)).find((section) => section.title === title)?.lines ?? []

describe('approvalSections', () => {
  test('lists each project, with its story, features and note', () => {
    const project = fixtureProject({ slug: 'plain', name: 'Plain Project', platformNote: 'iOS version in preparation.' })
    const all = lines('Project: Plain Project', [project])
    expect(all).toContain(project.summary)
    expect(all).toContain(project.description)
    expect(all).toContain(`Problem: ${project.problem}`)
    expect(all).toContain(`Solution: ${project.solution}`)
    expect(all).toContain(`Contribution: ${project.contribution}`)
    for (const feature of project.features) expect(all).toContain(`Feature: ${feature}`)
    expect(all).toContain('Note: iOS version in preparation.')
  })

  test('lists a product page group by group, with its steps, pricing and records', () => {
    const product = fixtureProduct()
    const all = lines('Project: Fixture Lab', [product])
    expect(all).toContain('Group: Set-up. Getting started.')
    expect(all).toContain('Group item: Guided setup')
    expect(all).toContain('Step: Ask for a demo. We show you the system.')
    expect(all).toContain('Pricing: Amounts are given on request.')
    expect(all).toContain('Records: Records are kept separate for each lab')
  })

  test("lists the product's own homepage teaser and headings with its page", () => {
    const product = fixtureProduct()
    const all = lines('Project: Fixture Lab', [product])
    const { teaser } = product.product!
    expect(all).toContain(`Teaser heading: ${teaser.heading}`)
    expect(all).toContain(`Teaser: ${teaser.lead}`)
    for (const highlight of teaser.highlights) expect(all).toContain(`Teaser highlight: ${highlight}`)
    expect(all).toContain('Capabilities heading: What a lab can do')
    expect(all).toContain('Closing heading: See it working in your lab')
    expect(all).toContain('Pricing link: See plans on the product site')
  })

  test('leaves out project sections when there are no projects', () => {
    const titles = approvalSections(content([])).map((section) => section.title)
    expect(titles.some((title) => title.startsWith('Project:'))).toBe(false)
  })
})

describe('renderApproval', () => {
  const sections = [{ title: 'Example', lines: ['A drafted line', 'Another line'] }]

  test('writes one unticked box per line', () => {
    const text = renderApproval(sections, '')
    expect(text).toContain('## Example')
    expect(text).toContain('- [ ] A drafted line')
  })

  test('keeps a tick when the wording is unchanged and drops it when it changes', () => {
    const earlier = '- [x] A drafted line\n- [x] Old wording'
    const text = renderApproval(sections, earlier)
    expect(text).toContain('- [x] A drafted line')
    expect(text).toContain('- [ ] Another line')
    expect(text).not.toContain('Old wording')
  })
})
