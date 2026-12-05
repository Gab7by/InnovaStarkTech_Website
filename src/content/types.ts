import type { StaticImageData } from 'next/image'
import type { Topic } from '@/lib/contact/topics'

export type Site = {
  name: string
  url?: string
  email?: string
  /** International format, for example "+233 20 000 0000". */
  phone?: string
  /** Digits only with country code, as used in wa.me links. */
  whatsapp?: string
  address?: string
  socials: { label: string; href: `https://${string}` }[]
  logo?: { src: string; width: number; height: number }
  controller?: { legalName: string; address?: string; dpcRegistration?: string; retention?: string }
}

export type ServiceSlug =
  | 'custom-software'
  | 'data-analytics'
  | 'healthtech'
  | 'agritech'
  | 'edtech'
  | 'small-business'

export type SectorId = 'healthcare' | 'education' | 'agriculture' | 'small-business'

export type Service = {
  slug: ServiceSlug
  title: string
  summary: string
  intro: string
  problems: string[]
  benefits: string[]
  sectors: SectorId[]
}

export type Sector = {
  id: SectorId
  name: string
  challenge: string
  solutions: string[]
  services: ServiceSlug[]
}

export type CategoryId =
  | 'web-applications'
  | 'mobile-applications'
  | 'saas-products'
  | 'healthcare-technology'
  | 'ecommerce-solutions'
  | 'business-management-systems'
  | 'other-digital-solutions'

export type Shot = { src: StaticImageData; alt: string; device: 'desktop' | 'mobile'; caption?: string }

export type ProjectLink =
  | { kind: 'visit' | 'demo'; label: string; href: `https://${string}` }
  | { kind: 'playstore'; label: string; href: `https://play.google.com/${string}` }
  | { kind: 'appstore'; label: string; href: `https://apps.apple.com/${string}` }

/** The extra content a commercial product gets on its own, longer page. */
export type ProductPage = {
  /** The contact topic its demo and sales buttons open. */
  topic: Topic
  /** The homepage section for a flagship: its own words, so another flagship never shows these. */
  teaser: {
    heading: string
    lead: string
    highlights: [string, string, string, string]
    primary: string
    secondary: string
  }
  capabilitiesHeading: string
  closing: { heading: string; body: string }
  groups: { id: string; title: string; summary: string; items: [string, ...string[]]; shot?: number }[]
  steps: { name: string; detail: string }[]
  pricing: { title: string; points: string[]; note: string; link?: { label: string; href: `https://${string}` } }
  records: { title: string; points: string[] }
}

export type Project = {
  slug: string
  name: string
  categories: [CategoryId, ...CategoryId[]]
  origin: 'client-work' | 'own-product'
  /** One sentence, used on cards and as the page description. */
  summary: string
  description: string
  problem: string
  solution: string
  contribution: string
  features: [string, ...string[]]
  screenshots: [Shot, ...Shot[]]
  links: [ProjectLink, ...ProjectLink[]]
  /** Plain text beside the buttons, for example that an iOS version is in preparation. */
  platformNote?: string
  /** Only technologies that can be verified. Leave out when unknown. */
  technologies?: string[]
  sector?: SectorId
  services: ServiceSlug[]
  /** The schema.org type used in structured data. */
  ld: 'SoftwareApplication' | 'MobileApplication' | 'CreativeWork'
  featured?: boolean
  /** At most one: the lead card, the menu link and the homepage section. */
  flagship?: boolean
  year?: number
  product?: ProductPage
}
