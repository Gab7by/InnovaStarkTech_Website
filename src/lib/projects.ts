import type { Project } from '@/content/types'
import type { NavFlagship } from './nav'

/** The one project promoted across the site, if any. */
export const flagshipOf = (projects: Project[]): Project | undefined => projects.find((project) => project.flagship)

export function navFlagship(projects: Project[]): NavFlagship | undefined {
  const flagship = flagshipOf(projects)
  return flagship && { name: flagship.name, href: `/projects/${flagship.slug}` }
}
