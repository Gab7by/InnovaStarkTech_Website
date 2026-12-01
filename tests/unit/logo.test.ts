import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { site } from '@/content/site'
import { colors } from '@/lib/theme'

const read = (path: string) => readFileSync(new URL(`../../public${path}`, import.meta.url), 'utf8')
const shapes = (svg: string) => [...svg.matchAll(/ d="([^"]+)"/g)].map((match) => match[1])
const fills = (svg: string) => [...svg.matchAll(/(?:fill|stroke)="(#[0-9a-fA-F]{6})"/g)].map((m) => m[1].toUpperCase())

describe('site logo', () => {
  const original = read('/brand/logo-colour.svg')
  const used = read(site.logo!.src)

  test('keeps every shape of the client artwork', () => {
    expect(shapes(used)).toHaveLength(3)
    expect(shapes(used)).toEqual(shapes(original))
  })

  test('turns the dark parts light and leaves the orange alone', () => {
    expect(new Set(fills(used))).toEqual(new Set(['#FA8E0E', colors.ink]))
  })

  test('declares the same size as the file', () => {
    expect(used).toContain(`width="${site.logo!.width}" height="${site.logo!.height}"`)
  })
})
