import type { Project, Sector, Service } from '@/content/types'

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

  for (const project of projects) {
    checkServices(project.slug, project.services)
    if (project.sector) checkSectors(project.slug, [project.sector])
    if (project.screenshots.length === 0) errors.push(`${project.slug}: needs a screenshot`)
    if (project.screenshots.some((shot) => !shot.alt.trim())) errors.push(`${project.slug}: screenshot alt text is empty`)
    if (project.links.some((link) => !link.href.startsWith('https://')))
      errors.push(`${project.slug}: links must use https`)
  }

  for (const text of strings({ services, sectors, projects })) {
    if (PLACEHOLDER.test(text)) errors.push(`placeholder text: "${text}"`)
  }

  return errors
}
