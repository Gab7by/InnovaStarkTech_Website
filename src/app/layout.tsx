import type { Metadata } from 'next'
import { Source_Sans_3, Unbounded } from 'next/font/google'
import type { ReactNode } from 'react'
import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import { JsonLd } from '@/components/ui/json-ld'
import { site } from '@/content/site'
import { organizationLd } from '@/lib/jsonld'
import { SITE_NAME, siteUrl } from '@/lib/seo'
import './globals.css'

// latin-ext carries the Ghanaian-language letters (ɛ ɔ ŋ ɖ ƒ ɣ ʋ) and the cedi sign.
const unbounded = Unbounded({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600'],
  variable: '--font-unbounded',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-source',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GH" className={`${unbounded.variable} ${sourceSans.variable}`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-orange focus:px-5 focus:py-3 focus:font-semibold focus:text-canvas"
        >
          Skip to content
        </a>
        <JsonLd data={organizationLd({ ...site, url: process.env.SITE_URL ? siteUrl() : undefined })} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
