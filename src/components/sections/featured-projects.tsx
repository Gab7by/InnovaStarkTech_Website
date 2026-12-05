import { Section } from '@/components/ui/section'
import { home } from '@/content/home'
import type { Project } from '@/content/types'
import { gridProjects } from '@/lib/projects'
import { ProjectCard } from './project-card'

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  // The flagship has its own homepage section.
  const others = gridProjects(projects)
  if (others.length === 0) return null

  const flagged = others.filter((project) => project.featured)
  const shown = flagged.length > 0 ? flagged : others.slice(0, 2)

  return (
    <Section labelledBy="projects-title">
      <h2 id="projects-title" className="text-h2">
        {home.headings.projects}
      </h2>
      <div className="alternate mt-12 flex flex-col gap-20">
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  )
}
