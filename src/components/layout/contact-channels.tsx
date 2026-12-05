import type { ReactNode } from 'react'
import { Pending } from '@/components/ui/pending'
import { site } from '@/content/site'
import { isProduction } from '@/lib/env'

const linkClass = 'inline-flex min-h-11 items-center text-ink-muted hover:text-orange'

/** A real detail as a row. A missing one is marked in previews and has no row on the live site. */
function Detail({ missing, children }: { missing: string; children: ReactNode }) {
  if (!children && isProduction()) return null

  return <li className="py-1">{children || <Pending label={missing} />}</li>
}

/** List items for email, phone, WhatsApp and address. Only real details are linked. */
export function ContactChannels() {
  return (
    <>
      <Detail missing="public email">
        {site.email && (
          <a href={`mailto:${site.email}`} className={linkClass}>
            {site.email}
          </a>
        )}
      </Detail>
      <Detail missing="phone number">
        {site.phone && (
          <a href={`tel:${site.phone.replace(/\s/g, '')}`} className={linkClass}>
            {site.phone}
          </a>
        )}
      </Detail>
      <Detail missing="WhatsApp number">
        {site.whatsapp && (
          <a href={`https://wa.me/${site.whatsapp}`} className={linkClass}>
            Message us on WhatsApp
          </a>
        )}
      </Detail>
      {site.address && <li className="py-2 text-ink-muted">{site.address}</li>}
    </>
  )
}

export function SocialLinks() {
  if (site.socials.length === 0) return <Detail missing="social links">{null}</Detail>

  return site.socials.map((social) => (
    <li key={social.href}>
      <a href={social.href} className={linkClass}>
        {social.label}
      </a>
    </li>
  ))
}
