import { Orbit } from '@/components/orbit/orbit'
import { ButtonLink } from '@/components/ui/button-link'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <div className="container-page pt-12 text-center sm:pt-20">
        <h1 id="hero-title" className="mx-auto max-w-5xl text-display">
          <span className="block">We don&apos;t just build software.</span>{' '}
          <span className="block">We solve real problems.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[56ch] text-lead text-ink-muted">
          Secure, scalable web and mobile software for healthcare, education, agriculture and small businesses in
          Ghana.
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
          <ButtonLink href="/contact" variant="primary">
            Book a consultation
          </ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            Explore our services
          </ButtonLink>
        </div>
      </div>
      <div className="relative left-1/2 mt-8 w-[160%] max-w-[70rem] -translate-x-1/2 sm:mt-12 sm:w-full">
        <Orbit variant="hero" />
      </div>
    </section>
  )
}
