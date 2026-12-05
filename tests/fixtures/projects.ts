// Test data only. App code must never import this file.
import type { Project } from '@/content/types'

const image = { src: '/fixture.png', width: 1200, height: 750 }

export function fixtureProject(overrides: Partial<Project> = {}): Project {
  return {
    slug: 'fixture-one',
    name: 'Fixture Product',
    categories: ['web-applications'],
    origin: 'client-work',
    summary: 'A product that exists only in tests.',
    description: 'Used to prove that project cards render.',
    problem: 'Fixtures had nowhere to live.',
    solution: 'A fixture file.',
    contribution: 'We wrote the fixture.',
    features: ['A first fixture feature', 'A second fixture feature'],
    sector: 'healthcare',
    services: ['healthtech'],
    screenshots: [{ src: image, alt: 'Fixture dashboard screen', device: 'desktop' }],
    links: [{ kind: 'visit', label: 'Visit Fixture Product', href: 'https://fixture.test' }],
    ld: 'CreativeWork',
    ...overrides,
  }
}

/** A flagship product with its extra page, for tests of the product layout. */
export function fixtureProduct(overrides: Partial<Project> = {}): Project {
  return fixtureProject({
    slug: 'fixture-product',
    name: 'Fixture Lab',
    categories: ['healthcare-technology', 'saas-products'],
    origin: 'own-product',
    flagship: true,
    ld: 'SoftwareApplication',
    product: {
      topic: 'clinislab-demo',
      teaser: {
        heading: 'Fixture teaser heading',
        lead: 'A fixture lead sentence.',
        highlights: ['First highlight', 'Second highlight', 'Third highlight', 'Fourth highlight'],
        primary: 'Request a demo',
        secondary: 'See what it does',
      },
      capabilitiesHeading: 'What a lab can do',
      closing: { heading: 'See it working in your lab', body: 'Book a demo and we will show you.' },
      groups: [
        { id: 'setup', title: 'Set-up', summary: 'Getting started.', items: ['Guided setup'], shot: 0 },
        { id: 'results', title: 'Results', summary: 'Working with results.', items: ['Result entry'] },
      ],
      steps: [{ name: 'Ask for a demo', detail: 'We show you the system.' }],
      pricing: {
        title: 'One monthly fee',
        points: ['One monthly fee per lab', 'No setup fee'],
        note: 'Amounts are given on request.',
        link: { label: 'See plans on the product site', href: 'https://fixture.test/pricing' },
      },
      records: { title: 'Records', points: ['Records are kept separate for each lab'] },
    },
    ...overrides,
  })
}
