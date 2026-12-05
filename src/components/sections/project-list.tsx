import Link from 'next/link'
import { pages } from '@/content/pages'
import type { Project } from '@/content/types'
import { flagshipOf, gridProjects } from '@/lib/projects'
import { LeadProject } from './lead-project'
import { ProjectBrowser } from './project-browser'

/** The Projects page body: the flagship product first, then everything else with filters. */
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

  const flagship = flagshipOf(projects)
  const others = gridProjects(projects)

  return (
    <div className="flex flex-col gap-20">
      {flagship && <LeadProject project={flagship} />}
      {others.length > 0 && (
        <section aria-labelledby={flagship ? 'more-title' : undefined}>
          {flagship && (
            <h2 id="more-title" className="mb-10 text-h2">
              {pages.projects.moreHeading}
            </h2>
          )}
          <ProjectBrowser projects={others} heading={flagship ? 'h3' : 'h2'} />
        </section>
      )}
    </div>
  )
}
