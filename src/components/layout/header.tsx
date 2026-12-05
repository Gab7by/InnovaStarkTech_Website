import Link from 'next/link'
import { ButtonLink } from '@/components/ui/button-link'
import { projects } from '@/content/projects'
import { navItems } from '@/lib/nav'
import { navFlagship } from '@/lib/projects'
import { Logo } from './logo'
import { MobileMenu } from './mobile-menu'
import { NavLink } from './nav-link'

export function Header() {
  const items = navItems(projects.length, navFlagship(projects))

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="container-page flex h-19 items-center justify-between gap-4">
        <Link href="/" className="inline-flex min-h-11 items-center rounded-field">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center md:flex">
          {items.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              excludes={item.excludes}
              className="inline-flex min-h-11 items-center rounded-full px-3 text-ink-muted decoration-2 underline-offset-8 hover:text-ink aria-[current]:text-ink aria-[current]:underline lg:px-4"
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden md:block">
          <ButtonLink href="/contact" variant="primary">
            Book a consultation
          </ButtonLink>
        </div>
        <MobileMenu items={items} />
      </div>
    </header>
  )
}
