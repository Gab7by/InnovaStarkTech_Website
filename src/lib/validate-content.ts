import { categories } from '@/content/categories'
import type { Project, Sector, Service } from '@/content/types'
import { topics } from '@/lib/contact/topics'
import { claimsIn, unqualifiedPlanFeatures } from './claims'

const PLACEHOLDER = /\b(lorem|ipsum|todo|tbd|placeholder)\b|example\.com/i

type Content = { services: Service[]; sectors: Sector[]; projects: Project[] }

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings)
  return []
}

function duplicates(values: string[]): string[] {
  return [...new Set(values.filter((value, index) => values.indexOf(value) !== index))]
}

/** Returns one message per problem. An empty list means the content is safe to publish. */
export function validateContent({ services, sectors, projects }: Content): string[] {
  const serviceSlugs = new Set<string>(services.map((service) => service.slug))
  const sectorIds = new Set<string>(sectors.map((sector) => sector.id))
  const errors: string[] = []

  const checkServices = (owner: string, list: string[]) => {
    for (const slug of list) if (!serviceSlugs.has(slug)) errors.push(`${owner}: unknown service "${slug}"`)
  }
  const checkSectors = (owner: string, list: string[]) => {
    for (const id of list) if (!sectorIds.has(id)) errors.push(`${owner}: unknown sector "${id}"`)
  }

  for (const slug of duplicates(services.map((s) => s.slug))) errors.push(`duplicate service slug "${slug}"`)
  for (const id of duplicates(sectors.map((s) => s.id))) errors.push(`duplicate sector "${id}"`)
  for (const slug of duplicates(projects.map((p) => p.slug))) errors.push(`duplicate project slug "${slug}"`)

  for (const service of services) checkSectors(service.slug, service.sectors)
  for (const sector of sectors) checkServices(sector.id, sector.services)

  const categoryIds = new Set<string>(categories.map((category) => category.id))
  const hostOf = (href: string) => {
    try {
      return new URL(href).hostname
    } catch {
      return ''
    }
  }

  if (projects.filter((project) => project.flagship).length > 1) errors.push('only one flagship project is allowed')

  for (const project of projects) {
    checkServices(project.slug, project.services)
    if (project.sector) checkSectors(project.slug, [project.sector])
    if (project.screenshots.length === 0) errors.push(`${project.slug}: needs a screenshot`)
    if (project.screenshots.some((shot) => !shot.alt.trim())) errors.push(`${project.slug}: screenshot alt text is empty`)
    if (project.links.some((link) => !link.href.startsWith('https://')))
      errors.push(`${project.slug}: links must use https`)

    if (project.categories.length === 0) errors.push(`${project.slug}: needs a category`)
    for (const id of project.categories) if (!categoryIds.has(id)) errors.push(`${project.slug}: unknown category "${id}"`)

    for (const link of project.links) {
      if (link.kind === 'playstore' && hostOf(link.href) !== 'play.google.com')
        errors.push(`${project.slug}: Play Store links must be on play.google.com`)
      if (link.kind === 'appstore' && hostOf(link.href) !== 'apps.apple.com')
        errors.push(`${project.slug}: App Store links must be on apps.apple.com`)
    }

    if (project.features.length === 0 || project.features.some((feature) => !feature.trim()))
      errors.push(`${project.slug}: features must not be empty or blank`)

    if (project.flagship && !project.product) errors.push(`${project.slug}: a flagship needs a product page`)

    if (project.product) {
      if (!(topics as string[]).includes(project.product.topic))
        errors.push(`${project.slug}: unknown topic "${project.product.topic}"`)
      for (const group of project.product.groups) {
        if (group.shot !== undefined && !project.screenshots[group.shot])
          errors.push(`${project.slug}: group "${group.id}" points at a screenshot that does not exist`)
      }
    }

    for (const reason of claimsIn(project.slug, strings(project))) errors.push(`${project.slug}: banned claim ${reason}`)
    for (const reason of unqualifiedPlanFeatures(project.slug, strings(project))) errors.push(`${project.slug}: ${reason}`)
  }

  for (const text of strings({ services, sectors, projects })) {
    if (PLACEHOLDER.test(text)) errors.push(`placeholder text: "${text}"`)
  }

  return errors
}
