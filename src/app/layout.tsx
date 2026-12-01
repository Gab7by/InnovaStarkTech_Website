import type { Metadata } from 'next'
import { Source_Sans_3, Unbounded } from 'next/font/google'
import type { ReactNode } from 'react'
import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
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
  title: 'InnovaStark Technologies',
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
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
