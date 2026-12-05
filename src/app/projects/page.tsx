import { CtaBand } from '@/components/sections/cta-band'
import { ProjectList } from '@/components/sections/project-list'
import { PageHeader } from '@/components/ui/page-header'
import { pages } from '@/content/pages'
import { projects } from '@/content/projects'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Projects',
  description: pages.projects.description,
  path: '/projects',
  // An empty list is not worth indexing.
  noindex: projects.length === 0,
})

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title={pages.projects.title} lead={projects.length > 0 ? pages.projects.lead : undefined} />
      <div className="container-page py-section">
        <ProjectList projects={projects} />
      </div>
      <CtaBand />
    </>
  )
}
