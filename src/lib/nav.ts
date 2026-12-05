export type NavItem = { label: string; href: string }

/** Primary navigation. Projects appears only once there is a project to show. */
export function navItems(projectCount: number): NavItem[] {
  return [
    { label: 'Services', href: '/services' },
    { label: 'Industries', href: '/industries' },
    ...(projectCount > 0 ? [{ label: 'Projects', href: '/projects' }] : []),
    { label: 'About', href: '/about' },
  ]
}
