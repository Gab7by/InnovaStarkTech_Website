// Test data only. App code must never import this file.
import type { Project } from '@/content/types'

const image = { src: '/fixture.png', width: 1200, height: 750 }

export function fixtureProject(overrides: Partial<Project> = {}): Project {
  return {
    slug: 'fixture-one',
    name: 'Fixture Product',
    summary: 'A product that exists only in tests.',
    description: 'Used to prove that project cards render.',
    sector: 'healthcare',
    services: ['healthtech'],
    screenshots: [{ src: image, alt: 'Fixture dashboard screen', device: 'desktop' }],
    links: [{ label: 'Visit Fixture Product', href: 'https://fixture.test' }],
    ...overrides,
  }
}
