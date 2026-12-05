import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import { ProjectActions } from '@/components/sections/project-actions'
import { ButtonLink } from '@/components/ui/button-link'
import type { Project } from '@/content/types'
import { fixtureProject } from '../fixtures/projects'

const play = {
  kind: 'playstore',
  label: 'Download on Google Play',
  href: 'https://play.google.com/store/apps/details?id=fixture',
} as const
const apple = {
  kind: 'appstore',
  label: 'Download on the App Store',
  href: 'https://apps.apple.com/gh/app/fixture/id1',
} as const
const primaryButtons = (html: string) =>
  [...html.matchAll(/class="([^"]*)"/g)].filter((match) => match[1].split(' ').includes('bg-orange')).length

const render = (links: Project['links'], extra: Partial<Project> = {}) =>
  renderToStaticMarkup(<ProjectActions project={fixtureProject({ links, ...extra })} />)

describe('ProjectActions', () => {
  test('never mentions the App Store without an App Store link', () => {
    expect(render([play])).not.toMatch(/app store/i)
    expect(render([{ kind: 'visit', label: 'Visit', href: 'https://fixture.test' }])).not.toMatch(/app store/i)
  })

  test('links the Play Store button to the exact listing', () => {
    const html = render([play])
    expect(html).toContain('href="https://play.google.com/store/apps/details?id=fixture"')
    expect(html).toContain('Download on Google Play')
  })

  test('shows the App Store button only once its link exists', () => {
    const html = render([play, apple])
    expect(html).toContain('href="https://apps.apple.com/gh/app/fixture/id1"')
    expect(html).toContain('Download on the App Store')
  })

  test('shows a note such as iOS in preparation as plain text', () => {
    const html = render([play], { platformNote: 'iOS version in preparation.' })
    expect(html).toContain('iOS version in preparation.')
    expect(html).not.toMatch(/<a[^>]*>[^<]*iOS version/)
  })

  test('opens outside links safely in a new tab and says so', () => {
    const html = render([play])
    expect(html).toContain('target="_blank"')
    expect(html).toContain('rel="noopener noreferrer"')
    expect(html).toContain('(opens in a new tab)')
  })

  test('makes only the first action the orange primary button', () => {
    const html = render([play, apple])
    expect(primaryButtons(html)).toBe(1)
  })
})

describe('ButtonLink', () => {
  test('keeps internal links in the same tab', () => {
    const html = renderToStaticMarkup(
      <ButtonLink href="/contact" variant="primary">
        Talk
      </ButtonLink>,
    )
    expect(html).toContain('href="/contact"')
    expect(html).not.toContain('target=')
  })
})
