import type { Project, Service, Site } from '@/content/types'
import { SITE_NAME } from './seo'

const CONTEXT = 'https://schema.org'

/** Only details the company has supplied appear. */
export function organizationLd(site: Site) {
  const { name, url, logo, email, phone, address, socials } = site

  return {
    '@context': CONTEXT,
    '@type': 'Organization',
    name,
    ...(url && { url }),
    ...(url && logo && { logo: `${url}${logo.src}` }),
    ...(email && { email }),
    ...(phone && { telephone: phone }),
    ...(address && { address }),
    ...(socials.length > 0 && { sameAs: socials.map((social) => social.href) }),
  }
}

export function serviceLd(service: Service, base: string) {
  return {
    '@context': CONTEXT,
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    url: `${base}/services/${service.slug}`,
    areaServed: 'Ghana',
    provider: { '@type': 'Organization', name: SITE_NAME },
  }
}

export function breadcrumbLd(items: { name: string; path: string }[], base: string) {
  return {
    '@context': CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  }
}

/** JSON for a script tag: `<` is escaped so text can never close the tag. */
export function serialiseLd(data: object): string {
  return JSON.stringify(data).replaceAll('<', `${String.fromCharCode(92)}u003c`)
}

const publisher = { '@type': 'Organization', name: SITE_NAME }

/** The live product's address, else the project's own page. No ratings, prices or counts are ever added. */
function liveUrl(project: Project, base: string): string {
  return project.links.find((link) => link.kind === 'visit' || link.kind === 'demo')?.href ?? `${base}/projects/${project.slug}`
}

export function softwareApplicationLd(project: Project, base: string) {
  return {
    '@context': CONTEXT,
    '@type': 'SoftwareApplication',
    name: project.name,
    description: project.summary,
    url: liveUrl(project, base),
    applicationCategory: project.categories.includes('healthcare-technology') ? 'HealthApplication' : 'BusinessApplication',
    operatingSystem: 'Web',
    author: publisher,
    publisher,
  }
}

export function mobileApplicationLd(project: Project, base: string) {
  const store = project.links.find((link) => link.kind === 'playstore')

  return {
    '@context': CONTEXT,
    '@type': 'MobileApplication',
    name: project.name,
    description: project.summary,
    url: `${base}/projects/${project.slug}`,
    // Matches the app's category on Google Play. Change it here if another kind of app is added.
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Android',
    ...(store && { downloadUrl: store.href }),
    author: publisher,
    publisher,
  }
}

export function creativeWorkLd(project: Project, base: string) {
  return {
    '@context': CONTEXT,
    '@type': 'CreativeWork',
    name: project.name,
    description: project.summary,
    url: liveUrl(project, base),
    creator: publisher,
  }
}

export function projectLd(project: Project, base: string) {
  if (project.ld === 'SoftwareApplication') return softwareApplicationLd(project, base)
  if (project.ld === 'MobileApplication') return mobileApplicationLd(project, base)
  return creativeWorkLd(project, base)
}
