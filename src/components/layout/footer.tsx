import Link from 'next/link'
import type { ReactNode } from 'react'
import { Pending } from '@/components/ui/pending'
import { projects } from '@/content/projects'
import { services } from '@/content/services'
import { site } from '@/content/site'
import { navItems } from '@/lib/nav'
import { Logo } from './logo'

const linkClass = 'inline-flex min-h-11 items-center text-ink-muted hover:text-orange'

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-sans text-body font-bold">{title}</h2>
      <ul className="mt-2">{children}</ul>
    </div>
  )
}

export function Footer() {
  const pages = [...navItems(projects.length), { label: 'Contact', href: '/contact' }]

  return (
    <footer className="border-t border-line py-14">
      <div className="container-page grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.6fr_1.2fr_0.8fr]">
        <div>
          <Logo className="h-16" />
          <p className="mt-4 max-w-[32ch] text-ink-muted">We don&apos;t just build software. We solve real problems.</p>
        </div>

        <Column title="Company">
          {pages.map((page) => (
            <li key={page.href}>
              <Link href={page.href} className={linkClass}>
                {page.label}
              </Link>
            </li>
          ))}
        </Column>

        <Column title="Services">
          {services.map((service) => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}`} className={linkClass}>
                {service.title}
              </Link>
            </li>
          ))}
        </Column>

        <Column title="Contact">
          <li>
            {site.email ? (
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            ) : (
              <Pending label="public email" />
            )}
          </li>
          <li>
            {site.phone ? (
              <a href={`tel:${site.phone.replace(/\s/g, '')}`} className={linkClass}>
                {site.phone}
              </a>
            ) : (
              <Pending label="phone number" />
            )}
          </li>
          <li>
            {site.whatsapp ? (
              <a href={`https://wa.me/${site.whatsapp}`} className={linkClass}>
                WhatsApp
              </a>
            ) : (
              <Pending label="WhatsApp number" />
            )}
          </li>
          {site.address && <li className="py-2 text-ink-muted">{site.address}</li>}
        </Column>

        <Column title="Follow">
          {site.socials.length > 0 ? (
            site.socials.map((social) => (
              <li key={social.href}>
                <a href={social.href} className={linkClass}>
                  {social.label}
                </a>
              </li>
            ))
          ) : (
            <li>
              <Pending label="social links" />
            </li>
          )}
          <li>
            <Link href="/privacy" className={linkClass}>
              Privacy
            </Link>
          </li>
        </Column>
      </div>
      <p className="container-page mt-12 text-small text-ink-subtle">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  )
}
