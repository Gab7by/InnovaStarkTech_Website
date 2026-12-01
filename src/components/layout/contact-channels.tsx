import { Pending } from '@/components/ui/pending'
import { site } from '@/content/site'

const linkClass = 'inline-flex min-h-11 items-center text-ink-muted hover:text-orange'

/** List items for email, phone, WhatsApp and address. Only real details are linked. */
export function ContactChannels() {
  return (
    <>
      <li className="py-1">
        {site.email ? (
          <a href={`mailto:${site.email}`} className={linkClass}>
            {site.email}
          </a>
        ) : (
          <Pending label="public email" />
        )}
      </li>
      <li className="py-1">
        {site.phone ? (
          <a href={`tel:${site.phone.replace(/\s/g, '')}`} className={linkClass}>
            {site.phone}
          </a>
        ) : (
          <Pending label="phone number" />
        )}
      </li>
      <li className="py-1">
        {site.whatsapp ? (
          <a href={`https://wa.me/${site.whatsapp}`} className={linkClass}>
            Message us on WhatsApp
          </a>
        ) : (
          <Pending label="WhatsApp number" />
        )}
      </li>
      {site.address && <li className="py-2 text-ink-muted">{site.address}</li>}
    </>
  )
}

export function SocialLinks() {
  if (site.socials.length === 0) {
    return (
      <li className="py-1">
        <Pending label="social links" />
      </li>
    )
  }

  return site.socials.map((social) => (
    <li key={social.href}>
      <a href={social.href} className={linkClass}>
        {social.label}
      </a>
    </li>
  ))
}
