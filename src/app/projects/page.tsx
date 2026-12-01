import type { Metadata } from 'next'
import { CtaBand } from '@/components/sections/cta-band'
import { ProjectList } from '@/components/sections/project-list'
import { PageHeader } from '@/components/ui/page-header'
import { pages } from '@/content/pages'
import { projects } from '@/content/projects'

export const metadata: Metadata = {
  title: 'Projects',
  // An empty list is not worth indexing.
  robots: projects.length > 0 ? undefined : { index: false },
}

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
