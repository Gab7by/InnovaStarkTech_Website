import type { Metadata, MetadataRoute } from 'next'
import { services } from '@/content/services'

type Env = Record<string, string | undefined>

export const SITE_NAME = 'InnovaStark Technologies'
export const SHARE_IMAGE = { url: '/opengraph-image', width: 1200, height: 630, alt: SITE_NAME }

export function siteUrl(env: Env = process.env): string {
  return (env.SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
}

/** Only the live site may be indexed. `SEO_ALLOW_INDEXING` lets a local audit see the live rules. */
export function isIndexable(env: Env = process.env): boolean {
  if (env.VERCEL) return env.VERCEL_ENV === 'production'
  return env.SEO_ALLOW_INDEXING === '1'
}

export function buildMetadata(
  { title, description, path, noindex }: { title: string; description: string; path: string; noindex?: boolean },
  env: Env = process.env,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: isIndexable(env) && !noindex, follow: true },
    // A page's own `openGraph` replaces the inherited one, so the image is named here too.
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'en_GH',
      type: 'website',
      images: [SHARE_IMAGE],
    },
    twitter: { card: 'summary_large_image', title, description, images: [SHARE_IMAGE.url] },
  }
}

export function sitemapEntries(
  projectCount: number,
  base: string,
  projectSlugs: string[] = [],
): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/about',
    '/services',
    ...services.map((service) => `/services/${service.slug}`),
    '/industries',
    ...(projectCount > 0 ? ['/projects'] : []),
    ...projectSlugs.map((slug) => `/projects/${slug}`),
    '/contact',
    '/privacy',
  ]
  return paths.map((path) => ({ url: `${base}${path}` }))
}
