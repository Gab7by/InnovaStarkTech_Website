import { Orbit } from '@/components/orbit/orbit'
import { ButtonLink } from '@/components/ui/button-link'
import { pages } from '@/content/pages'

export default function NotFound() {
  return (
    <div className="container-page py-section text-center">
      <h1 className="text-display">{pages.notFound.title}</h1>
      <p className="mx-auto mt-5 max-w-[48ch] text-lead text-ink-muted">{pages.notFound.lead}</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink href="/" variant="primary">
          Go to the homepage
        </ButtonLink>
        <ButtonLink href="/services" variant="secondary">
          Explore our services
        </ButtonLink>
      </div>
      <div className="mx-auto mt-10 max-w-2xl">
        <Orbit variant="lost" />
      </div>
    </div>
  )
}
