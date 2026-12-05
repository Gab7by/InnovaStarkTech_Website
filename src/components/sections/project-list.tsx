import Link from 'next/link'
import { pages } from '@/content/pages'
import type { Project } from '@/content/types'
import { ProjectCard } from './project-card'

export function ProjectList({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return (
      <div className="border-t border-line pt-8">
        <p className="text-lead">{pages.projects.empty}</p>
        <Link href="/contact" className="text-link mt-3 inline-flex min-h-11 items-center font-semibold">
          {pages.projects.emptyAction}
        </Link>
      </div>
    )
  }

  return (
    <div className="alternate flex flex-col gap-24">
      {projects.map((project, index) => (
        <ProjectCard key={project.slug} project={project} heading="h2" priority={index === 0} detailed />
      ))}
    </div>
  )
}
