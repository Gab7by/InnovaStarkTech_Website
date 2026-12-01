import { Source_Sans_3, Unbounded } from 'next/font/google'
import type { ReactNode } from 'react'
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GH" className={`${unbounded.variable} ${sourceSans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
