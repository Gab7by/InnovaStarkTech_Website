import type { StaticImageData } from 'next/image'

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

export type Shot = { src: StaticImageData; alt: string; device: 'desktop' | 'mobile' }

export type Project = {
  slug: string
  name: string
  summary: string
  description: string
  sector: SectorId
  services: ServiceSlug[]
  screenshots: [Shot, ...Shot[]]
  links: { label: string; href: `https://${string}` }[]
  featured?: boolean
  year?: number
}
