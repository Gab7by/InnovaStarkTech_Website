import { Orbit } from '@/components/orbit/orbit'
import { ButtonLink } from '@/components/ui/button-link'
import { home } from '@/content/home'

/** The closing invitation on the logo navy, with the orbit passing underneath. */
export function CtaBand({
  href = '/contact',
  label = 'Book a consultation',
  heading = home.headings.cta,
  body = home.ctaBody,
  secondary,
}: {
  href?: string
  label?: string
  heading?: string
  body?: string
  secondary?: { href: string; label: string }
}) {
  return (
    <section aria-labelledby="cta-title" className="overflow-hidden bg-navy pt-section">
      <div className="container-page text-center">
        <h2 id="cta-title" className="text-h2">
          {heading}
        </h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-lead text-ink-muted">{body}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <ButtonLink href={href} variant="primary">
            {label}
          </ButtonLink>
          {secondary && (
            <ButtonLink href={secondary.href} variant="secondary">
              {secondary.label}
            </ButtonLink>
          )}
        </div>
      </div>
      <div className="relative left-1/2 w-[160%] max-w-[60rem] -translate-x-1/2 sm:w-full">
        <Orbit variant="band" />
      </div>
    </section>
  )
}
