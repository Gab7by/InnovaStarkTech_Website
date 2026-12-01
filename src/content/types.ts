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
  logo?: { src: string; width: number; height: number; plate?: boolean }
  controller?: { legalName: string; address?: string; dpcRegistration?: string; retention?: string }
}
