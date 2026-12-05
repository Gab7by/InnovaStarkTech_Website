export type NavItem = {
  label: string
  href: string
  /** Pages under `href` that belong to another menu item, so this one is not marked current there. */
  excludes?: string[]
}

export type NavFlagship = { name: string; href: string }

/** Primary navigation. Projects and the flagship product appear only once there is a project. */
export function navItems(projectCount: number, flagship?: NavFlagship): NavItem[] {
  const hasProjects = projectCount > 0

  return [
    { label: 'Services', href: '/services' },
    { label: 'Industries', href: '/industries' },
    ...(hasProjects
      ? [{ label: 'Projects', href: '/projects', excludes: flagship ? [flagship.href] : undefined }]
      : []),
    ...(hasProjects && flagship ? [{ label: flagship.name, href: flagship.href }] : []),
    { label: 'About', href: '/about' },
  ]
}

const under = (pathname: string, base: string) => pathname === base || pathname.startsWith(`${base}/`)

/** `page` on the page itself, `true` on a page beneath it, nothing elsewhere or on an excluded page. */
export function currentState(pathname: string, href: string, excludes: string[] = []): 'page' | 'true' | undefined {
  if (pathname === href) return 'page'
  if (!under(pathname, href)) return undefined
  return excludes.some((excluded) => under(pathname, excluded)) ? undefined : 'true'
}
