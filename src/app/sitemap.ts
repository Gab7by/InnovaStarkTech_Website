import type { MetadataRoute } from 'next'
import { projects } from '@/content/projects'
import { sitemapEntries, siteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries(
    projects.length,
    siteUrl(),
    projects.map((project) => project.slug),
  )
}
