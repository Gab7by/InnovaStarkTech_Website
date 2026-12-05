import { readFileSync } from 'node:fs'

/**
 * The browser-test loader cannot import image files, so it cannot load `projects.ts`.
 * Slugs are read from the file's text instead; a unit test keeps this in step with the real list.
 */
export function projectSlugs(): string[] {
  const source = readFileSync(new URL('../../src/content/projects.ts', import.meta.url), 'utf8')
  return [...source.matchAll(/^\s*slug:\s*'([^']+)'/gm)].map((match) => match[1])
}
