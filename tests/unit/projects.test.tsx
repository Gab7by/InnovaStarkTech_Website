import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import { ProjectList } from '@/components/sections/project-list'
import { fixtureProject } from '../fixtures/projects'

const many = (count: number) => Array.from({ length: count }, (_, i) => fixtureProject({ slug: `p${i}` }))
const render = (count: number) => renderToStaticMarkup(<ProjectList projects={many(count)} />)

describe('ProjectList', () => {
  test('says honestly that nothing is listed yet, and offers contact', () => {
    const html = render(0)
    expect(html).toContain('Our launched products will appear here soon.')
    expect(html).toContain('href="/contact"')
    expect(html).not.toContain('<article')
  })

  test.each([1, 5])('renders %i project(s) as articles', (count) => {
    expect(render(count).match(/<article/g)).toHaveLength(count)
  })

  test('lets a very long unbroken name wrap', () => {
    const name = 'A'.repeat(60)
    const html = renderToStaticMarkup(<ProjectList projects={[fixtureProject({ name })]} />)
    expect(html).toMatch(new RegExp(`<h[23][^>]*break-words[^>]*>${name}`))
  })

  test('puts project names directly under the page heading', () => {
    expect(render(1)).toMatch(/<h2[^>]*>Fixture Product/)
  })
})

describe('app code', () => {
  test('never imports test fixtures', () => {
    const src = fileURLToPath(new URL('../../src', import.meta.url))
    const files = readdirSync(src, { recursive: true, encoding: 'utf8' }).filter((file) => /\.tsx?$/.test(file))
    expect(files.length).toBeGreaterThan(10)
    for (const file of files) expect(readFileSync(join(src, file), 'utf8'), file).not.toContain('tests/fixtures')
  })
})
