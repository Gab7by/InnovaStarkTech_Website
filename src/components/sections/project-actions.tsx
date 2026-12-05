import { ButtonLink } from '@/components/ui/button-link'
import type { Project } from '@/content/types'

/**
 * The buttons for a project's links, in the order given: the first is the orange primary action.
 * A store button exists only for a store link that exists, so an App Store button cannot appear early.
 */
export function ProjectActions({ project }: { project: Project }) {
  return (
    <div>
      <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {project.links.map((link, index) => (
          <li key={link.href} className="flex flex-col sm:inline-flex">
            <ButtonLink href={link.href} variant={index === 0 ? 'primary' : 'secondary'}>
              {link.label}
            </ButtonLink>
          </li>
        ))}
      </ul>
      {project.platformNote && <p className="mt-3 text-small text-ink-muted">{project.platformNote}</p>}
    </div>
  )
}
