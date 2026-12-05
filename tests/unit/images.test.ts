import { readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, test } from 'vitest'
import { projects } from '@/content/projects'
import { flagshipSlug, gridCount, projectSlugs } from '../e2e/projects-helper'
import pixel from '../fixtures/pixel.webp'

const imagesDir = fileURLToPath(new URL('../../src/content/images/projects', import.meta.url))
const projectsSource = readFileSync(new URL('../../src/content/projects.ts', import.meta.url), 'utf8')

function imageFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return imageFiles(path)
    return entry.name === 'README.md' ? [] : [path]
  })
}

describe('image imports', () => {
  test('a webp imports as a static image', () => {
    expect(pixel.width).toBe(2)
    expect(pixel.height).toBe(2)
    expect(typeof pixel.src).toBe('string')
  })
})

describe('project images', () => {
  const files = imageFiles(imagesDir)

  test('are webp, within width and size limits', async () => {
    const sharp = (await import('sharp')).default
    for (const file of files) {
      expect(extname(file), file).toBe('.webp')
      const { width = 0 } = await sharp(file).metadata()
      expect(width, file).toBeLessThanOrEqual(1600)
      const limit = width > 800 ? 200 * 1024 : 120 * 1024
      expect(statSync(file).size, file).toBeLessThanOrEqual(limit)
    }
  })

  test('are all imported by projects.ts', () => {
    for (const file of files) {
      const relative = file.slice(imagesDir.length + 1).replaceAll('\\', '/')
      expect(projectsSource, relative).toContain(`images/projects/${relative}`)
    }
  })
})

describe('projectSlugs', () => {
  test('matches the real list', () => {
    expect(projectSlugs()).toEqual(projects.map((project) => project.slug))
  })

  test('finds the flagship and the grid size like the real list', () => {
    expect(flagshipSlug()).toBe(projects.find((project) => project.flagship)?.slug)
    expect(gridCount()).toBe(projects.filter((project) => !project.flagship).length)
  })
})
