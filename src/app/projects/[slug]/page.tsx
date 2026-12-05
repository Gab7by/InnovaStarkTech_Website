import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductDetail } from '@/components/sections/product-detail'
import { ProjectDetail } from '@/components/sections/project-detail'
import { JsonLd } from '@/components/ui/json-ld'
import { categoryLabel } from '@/content/categories'
import { projects } from '@/content/projects'
import { breadcrumbLd, projectLd } from '@/lib/jsonld'
import { buildMetadata, siteUrl } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

type Props = { params: Promise<{ slug: string }> }

const find = async (params: Props['params']) => {
  const { slug } = await params
  return projects.find((project) => project.slug === slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await find(params)
  if (!project) return {}

  return buildMetadata({
    title: `${project.name}: ${categoryLabel(project.categories[0])}`,
    description: project.summary,
    path: `/projects/${project.slug}`,
  })
}

export default async function ProjectPage({ params }: Props) {
  const project = await find(params)
  if (!project) notFound()

  const base = siteUrl()

  return (
    <>
      <JsonLd data={projectLd(project, base)} />
      <JsonLd
        data={breadcrumbLd(
          [
            { name: 'Projects', path: '/projects' },
            { name: project.name, path: `/projects/${project.slug}` },
          ],
          base,
        )}
      />
      {project.product ? <ProductDetail project={project} /> : <ProjectDetail project={project} />}
    </>
  )
}
