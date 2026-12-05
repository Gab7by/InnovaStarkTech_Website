import type { Service, Site } from '@/content/types'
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
