import { categories, type Category } from '@/content/categories'
import type { CategoryId, Project } from '@/content/types'
import type { NavFlagship } from './nav'

/** The one project promoted across the site, if any. */
export const flagshipOf = (projects: Project[]): Project | undefined => projects.find((project) => project.flagship)

export function navFlagship(projects: Project[]): NavFlagship | undefined {
  const flagship = flagshipOf(projects)
  return flagship && { name: flagship.name, href: `/projects/${flagship.slug}` }
}

/** The projects shown as ordinary cards: everything except the flagship, in their given order. */
export const gridProjects = (projects: Project[]): Project[] => projects.filter((project) => !project.flagship)

/** Categories that some card in the grid belongs to, in the approved order. */
export function categoriesInUse(projects: Project[]): Category[] {
  const used = new Set(gridProjects(projects).flatMap((project) => project.categories))
  return categories.filter((category) => used.has(category.id))
}

export function filterByCategory(projects: Project[], id: CategoryId | 'all'): Project[] {
  return id === 'all' ? projects : projects.filter((project) => project.categories.includes(id))
}
