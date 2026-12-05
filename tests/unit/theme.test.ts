import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { contrastRatio } from '@/lib/contrast'
import { colors } from '@/lib/theme'

describe('contrastRatio', () => {
  test('is 21 for black on white and 1 for a colour on itself', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5)
    expect(contrastRatio('#FA8D0C', '#FA8D0C')).toBe(1)
  })
})

describe('colour tokens', () => {
  test('match the approved palette', () => {
    expect(colors).toMatchObject({
      canvas: '#05041A', surface1: '#0C0A29', surface2: '#141238', navy: '#060056',
      ink: '#F4F4FA', inkMuted: '#BDBCD8', inkSubtle: '#9493B8', orange: '#FA8D0C',
      orangeHover: '#FFA436', error: '#FF9B9B', success: '#5FD6A0', line: '#26244C',
      lineStrong: '#6E6CA3',
    })
  })

  test('text colours are readable on every surface', () => {
    for (const fg of [colors.ink, colors.inkMuted, colors.inkSubtle, colors.orange, colors.error, colors.success]) {
      for (const bg of [colors.canvas, colors.surface1, colors.surface2]) {
        expect(contrastRatio(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5)
      }
    }
  })

  test('button text and the navy band are readable', () => {
    expect(contrastRatio(colors.canvas, colors.orange)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(colors.canvas, colors.orangeHover)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(colors.inkMuted, colors.navy)).toBeGreaterThanOrEqual(4.5)
  })

  test('input borders stand out from fields', () => {
    expect(contrastRatio(colors.lineStrong, colors.surface2)).toBeGreaterThanOrEqual(3)
  })

  test('every token is declared in the stylesheet', () => {
    const css = readFileSync(new URL('../../src/app/globals.css', import.meta.url), 'utf8').toUpperCase()
    for (const hex of Object.values(colors)) expect(css).toContain(hex)
  })
})
