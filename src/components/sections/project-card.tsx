import Image from 'next/image'
import { categoryLabel } from '@/content/categories'
import { sectors } from '@/content/sectors'
import type { Project, Shot } from '@/content/types'

function Screenshot({ shot, preload }: { shot: Shot; preload?: boolean }) {
  const mobile = shot.device === 'mobile'

  return (
    <Image
      src={shot.src}
      alt={shot.alt}
      preload={preload}
      sizes={mobile ? '260px' : '(min-width: 1024px) 560px, 100vw'}
      className={`h-auto w-full rounded-field border border-line ${mobile ? 'mx-auto max-w-[16.25rem]' : ''}`}
    />
  )
}

/** A launched product. `detailed` adds the full description and the remaining screenshots. */
export function ProjectCard({
  project,
  priority,
  detailed,
  heading: Heading = 'h3',
}: {
  project: Project
  priority?: boolean
  detailed?: boolean
  /** Match the page outline: `h2` when the card sits directly under the page heading. */
  heading?: 'h2' | 'h3'
}) {
  const [first, ...rest] = project.screenshots
  const sector = sectors.find((item) => item.id === project.sector)

  return (
    <article className="reveal grid min-w-0 gap-6 lg:grid-cols-2 lg:items-center lg:gap-14">
      <div className="min-w-0">
        <Screenshot shot={first} preload={priority} />
        {detailed && rest.length > 0 && (
          <ul className="mt-4 grid grid-cols-2 items-start gap-4">
            {rest.map((shot) => (
              <li key={shot.alt}>
                <Screenshot shot={shot} />
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="min-w-0">
        <Heading className="font-sans text-h3 break-words">{project.name}</Heading>
        <p className="mt-2 text-small text-ink-subtle">
          {[sector?.name ?? categoryLabel(project.categories[0]), project.year].filter(Boolean).join(', ')}
        </p>
        <p className="mt-4 text-lead">{project.summary}</p>
        {detailed && <p className="mt-4 text-ink-muted">{project.description}</p>}
        <ul className="mt-4 flex flex-wrap gap-x-6">
          {project.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-link inline-flex min-h-11 items-center font-semibold">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
