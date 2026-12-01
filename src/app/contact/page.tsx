import type { Metadata } from 'next'
import { ContactForm } from '@/components/forms/contact-form'
import { ContactChannels, SocialLinks } from '@/components/layout/contact-channels'
import { PageHeader } from '@/components/ui/page-header'
import { pages } from '@/content/pages'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
  const copy = pages.contact

  return (
    <>
      <PageHeader title={copy.title} lead={copy.lead} />
      <div className="container-page grid gap-16 py-section lg:grid-cols-[7fr_5fr]">
        <ContactForm />
        <div className="flex flex-col gap-12">
          <div id="reach-us" className="scroll-mt-24 border-t border-line-strong pt-6">
            <h2 className="font-sans text-h3">{copy.reachTitle}</h2>
            <ul className="mt-3">
              <ContactChannels />
              <SocialLinks />
            </ul>
          </div>
          <div className="border-t border-line-strong pt-6">
            <h2 className="font-sans text-h3">{copy.partnershipTitle}</h2>
            <p className="mt-3 max-w-[46ch] text-ink-muted">{copy.partnershipText}</p>
          </div>
        </div>
      </div>
    </>
  )
}
