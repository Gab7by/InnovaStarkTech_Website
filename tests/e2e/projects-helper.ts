import { readFileSync } from 'node:fs'

const source = () => readFileSync(new URL('../../src/content/projects.ts', import.meta.url), 'utf8')

/**
 * The browser-test loader cannot import image files, so it cannot load `projects.ts`.
 * Slugs are read from the file's text instead; a unit test keeps this in step with the real list.
 */
export function projectSlugs(): string[] {
  return [...source().matchAll(/^\s*slug:\s*'([^']+)'/gm)].map((match) => match[1])
}

/** The slug of the project flagged `flagship: true`, if any, read the same way. */
export function flagshipSlug(): string | undefined {
  // Entries are separated by their opening brace at the start of a line of the array.
  const entries = source().split(/^\s{2}\{\s*$/m).slice(1)
  const flagged = entries.find((entry) => /^\s*flagship:\s*true/m.test(entry))
  return flagged?.match(/^\s*slug:\s*'([^']+)'/m)?.[1]
}

/** How many projects appear as ordinary cards (everything except the flagship). */
export function gridCount(): number {
  return projectSlugs().length - (flagshipSlug() ? 1 : 0)
}
