import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import { Footer } from '@/components/layout/footer'
import { about } from '@/content/about'
import { home } from '@/content/home'
import { projects } from '@/content/projects'
import { sectors } from '@/content/sectors'
import { services } from '@/content/services'
import type { Project, Service } from '@/content/types'
import { validateContent } from '@/lib/validate-content'
import { fixtureProduct, fixtureProject } from '../fixtures/projects'

const real = { services, sectors, projects }
const withProjects = (...list: Project[]) => validateContent({ services, sectors, projects: list })

describe('published content', () => {
  test('has six services and four sectors and passes validation', () => {
    expect(services.map((s) => s.slug)).toEqual([
      'custom-software', 'data-analytics', 'healthtech', 'agritech', 'edtech', 'small-business',
    ])
    expect(sectors.map((s) => s.id)).toEqual(['healthcare', 'education', 'agriculture', 'small-business'])
    expect(validateContent(real)).toEqual([])
  })

  test('gives every service three problems and three benefits', () => {
    for (const service of services) {
      expect(service.problems, service.slug).toHaveLength(3)
      expect(service.benefits, service.slug).toHaveLength(3)
    }
  })

  test('keeps the service wording supplied by the client', () => {
    expect(services.map((s) => [s.title, s.summary])).toEqual([
      ['Custom Software Development', 'Building tailored web applications, mobile applications, business management systems, and other digital solutions.'],
      ['Data Analytics & Business Intelligence', 'Helping organisations transform raw data into meaningful insights for better decision-making.'],
      ['HealthTech Solutions', 'Developing digital healthcare solutions that improve healthcare delivery, laboratory operations, patient management, and access to healthcare services.'],
      ['AgriTech Solutions', 'Leveraging technology and data to improve agricultural productivity, efficiency, and access to information.'],
      ['EdTech Solutions', 'Creating digital learning platforms, educational management systems, and tools that improve teaching and learning.'],
      ['Digital Solutions for Small Businesses', 'Helping small businesses streamline operations, improve customer engagement, establish an online presence, and grow through technology.'],
    ])
  })

  test('keeps the mission, vision, introduction and philosophy verbatim', () => {
    expect(about.mission).toBe(
      "To identify Ghana's most pressing challenges across healthcare, education, agriculture, and small businesses, and develop innovative, secure, and scalable web and mobile software solutions that empower businesses, improve service delivery, and drive sustainable national development.",
    )
    expect(about.vision).toBe(
      "To become Ghana's leading problem-solving technology company, transforming critical sectors through digital innovation and positioning Ghana as a hub for impactful, globally competitive software solutions.",
    )
    expect(about.introduction).toHaveLength(4)
    expect(about.introduction[0]).toBe(
      'At InnovaStark Technologies, we believe technology should solve real problems that people face every day.',
    )
    expect(about.philosophy.quote).toBe("We don't just build software; we solve real problems.")
  })

  test('uses the approved homepage headings', () => {
    expect(Object.values(home.headings)).toEqual([
      'Software that starts with the problem.', 'What we build', 'Four sectors Ghana depends on',
      'How we work for you', "Products we've launched", "Where we're headed", 'Have a problem worth solving?',
    ])
    expect(home.ctaBody).toBe('Tell us what is slowing your organisation down.')
  })

  test('names the four values and four steps', () => {
    expect(about.values.map((v) => v.name)).toEqual(['Problem first', 'Secure by design', 'Built to scale', 'Rooted in Ghana'])
    expect(about.approach.map((a) => a.name)).toEqual(['Understand', 'Design', 'Build', 'Support'])
  })

  test('links every service from the footer', () => {
    const footer = renderToStaticMarkup(<Footer />)
    for (const service of services) expect(footer).toContain(`href="/services/${service.slug}"`)
  })
})

describe('validateContent', () => {
  test('accepts a complete project', () => {
    expect(withProjects(fixtureProject())).toEqual([])
  })

  test.each<[string, Project[], RegExp]>([
    ['a duplicate slug', [fixtureProject(), fixtureProject()], /duplicate project slug "fixture-one"/],
    ['empty alt text', [fixtureProject({ screenshots: [{ ...fixtureProject().screenshots[0], alt: ' ' }] })], /alt text/],
    ['an insecure link', [fixtureProject({ links: [{ kind: 'visit', label: 'Visit', href: 'http://fixture.test' as `https://${string}` }] })], /https/],
    ['an unknown service', [fixtureProject({ services: ['nope' as Project['services'][number]] })], /unknown service "nope"/],
    ['an unknown sector', [fixtureProject({ sector: 'mining' as Project['sector'] })], /unknown sector "mining"/],
    ['lorem text', [fixtureProject({ summary: 'Lorem ipsum dolor' })], /placeholder/],
    ['a TODO', [fixtureProject({ description: 'TODO: write this' })], /placeholder/],
    ['an example.com link', [fixtureProject({ links: [{ kind: 'visit', label: 'Visit', href: 'https://example.com' }] })], /placeholder/],
  ])('rejects %s', (_name, list, message) => {
    expect(withProjects(...list).join('\n')).toMatch(message)
  })

  test('accepts a complete product', () => {
    expect(withProjects(fixtureProduct())).toEqual([])
  })

  const play = (href: string) =>
    ({ kind: 'playstore', label: 'Get it', href }) as unknown as Project['links'][number]
  const store = (href: string) =>
    ({ kind: 'appstore', label: 'Get it', href }) as unknown as Project['links'][number]
  const product = fixtureProduct().product!

  test.each<[string, Project[], RegExp]>([
    ['an unknown category', [fixtureProject({ categories: ['mining'] as never })], /unknown category "mining"/],
    ['no category', [fixtureProject({ categories: [] as never })], /needs a category/],
    ['a Play link on another host', [fixtureProject({ links: [play('https://play.google.com.evil.test/x')] })], /play\.google\.com/],
    ['an App Store link with no address', [fixtureProject({ links: [store('')] })], /apps\.apple\.com/],
    ['an App Store link on another host', [fixtureProject({ links: [store('https://example.org/app')] })], /apps\.apple\.com/],
    ['no features', [fixtureProject({ features: [] as never })], /features/],
    ['a blank feature', [fixtureProject({ features: ['Fine', '  '] })], /features/],
    ['two flagships', [fixtureProduct(), fixtureProduct({ slug: 'second', flagship: true })], /one flagship/],
    ['an unknown product topic', [fixtureProduct({ product: { ...product, topic: 'nope' as never } })], /unknown topic "nope"/],
    [
      'a group pointing at a missing screenshot',
      [fixtureProduct({ product: { ...product, groups: [{ ...product.groups[0], shot: 4 }] } })],
      /screenshot that does not exist/,
    ],
    ['a banned claim', [fixtureProduct({ slug: 'clinislab', summary: 'Trusted by many labs' })], /banned claim/],
    ['a flagship without a product page', [fixtureProject({ flagship: true })], /needs a product page/],
    [
      'a product group naming an API without its plan',
      [fixtureProduct({ slug: 'clinislab', product: { ...product, groups: [{ ...product.groups[0], items: ['An API and webhooks'] }] } })],
      /plan/,
    ],
  ])('rejects %s', (_name, list, message) => {
    expect(withProjects(...list).join('\n')).toMatch(message)
  })

  test('accepts a real Play Store link and a real App Store link', () => {
    const links = [play('https://play.google.com/store/apps/details?id=x'), store('https://apps.apple.com/gh/app/x/id1')]
    expect(withProjects(fixtureProject({ links: links as never }))).toEqual([])
  })

  test('rejects a duplicate service', () => {
    const doubled: Service[] = [...services, services[0]]
    expect(validateContent({ services: doubled, sectors, projects: [] }).join('\n')).toMatch(/duplicate service slug/)
  })
})
