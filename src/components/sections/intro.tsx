import { Section } from '@/components/ui/section'
import { about } from '@/content/about'
import { home } from '@/content/home'
import Link from 'next/link'

export function Intro() {
  const [belief, focus] = about.introduction

  return (
    <Section labelledBy="intro-title">
      <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <h2 id="intro-title" className="text-h2">
          {home.headings.intro}
        </h2>
        <div className="max-w-[60ch]">
          <p className="text-lead">{belief}</p>
          <p className="mt-5 text-ink-muted">{focus}</p>
          <Link href="/about" className="text-link mt-4 inline-flex min-h-11 items-center font-semibold">
            Read our story
          </Link>
        </div>
      </div>
    </Section>
  )
}
