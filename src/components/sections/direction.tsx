import { Section } from '@/components/ui/section'
import { about } from '@/content/about'
import { home } from '@/content/home'

/** Mission and vision, word for word. */
export function Direction({ title = home.headings.direction }: { title?: string }) {
  const statements = [
    { name: 'Mission', text: about.mission },
    { name: 'Vision', text: about.vision },
  ]

  return (
    <Section labelledBy="direction-title">
      <h2 id="direction-title" className="text-h2">
        {title}
      </h2>
      <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
        {statements.map((statement) => (
          <div key={statement.name} className="border-t border-line-strong pt-6">
            <h3 className="text-h3">{statement.name}</h3>
            <p className="mt-4 max-w-[60ch] text-lead text-ink-muted">{statement.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
