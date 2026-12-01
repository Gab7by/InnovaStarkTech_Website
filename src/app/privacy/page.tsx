import Link from 'next/link'
import type { ReactNode } from 'react'
import { PageHeader } from '@/components/ui/page-header'
import { Pending } from '@/components/ui/pending'
import { pages } from '@/content/pages'
import { site } from '@/content/site'
import { buildMetadata } from '@/lib/seo'

// Drafted wording. A qualified person must review it before launch (docs/content-approval.md).
export const metadata = buildMetadata({
  title: 'Privacy',
  description: pages.privacy.description,
  path: '/privacy',
})

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <h2 className="font-sans text-h3">{title}</h2>
      <div className="flex max-w-[64ch] flex-col gap-4 text-ink-muted">{children}</div>
    </section>
  )
}

function Email() {
  return site.email ? (
    <a href={`mailto:${site.email}`} className="text-link">
      {site.email}
    </a>
  ) : (
    <Pending label="public email" />
  )
}

export default function PrivacyPage() {
  const controller = site.controller

  return (
    <>
      <PageHeader
        title="Privacy notice"
        lead="How we handle personal information on this website, under Ghana's Data Protection Act, 2012 (Act 843)."
      />
      <div className="container-page py-section">
        <Part title="Who we are">
          <p>
            {controller?.legalName ?? <Pending label="legal company name" />} operates this website and decides how the
            information sent through it is used. We trade as {site.name}.
          </p>
          {controller?.address && <p>Address: {controller.address}</p>}
          {controller?.dpcRegistration && (
            <p>Data Protection Commission registration: {controller.dpcRegistration}</p>
          )}
          <p>
            Contact us about your information: <Email />
          </p>
        </Part>

        <Part title="What we collect">
          <p>
            When you send the contact form: your name, email address, chosen topic and message, and your phone number
            and organisation if you give them.
          </p>
          <p>
            Our hosting provider also processes technical details such as your internet address, to deliver the site,
            keep it secure and limit repeated submissions.
          </p>
          <p>This website does not use advertising or analytics cookies.</p>
        </Part>

        <Part title="Why we use it">
          <p>
            To read and answer your enquiry, which you ask us to do when you tick the box on the{' '}
            <Link href="/contact" className="text-link">
              contact form
            </Link>
            , and to protect the form from misuse. We do not sell your information or use it for unrelated marketing.
          </p>
        </Part>

        <Part title="Who processes it">
          <p>
            Vercel hosts this website. Resend delivers the form to our inbox. The provider of our email service stores
            the message. They process the information to provide those services to us.
          </p>
        </Part>

        <Part title="Transfers outside Ghana">
          <p>
            These providers operate outside Ghana, so your information may be stored or processed in other countries,
            including in Europe and the United States.
          </p>
        </Part>

        <Part title="How long we keep it">
          <p>{controller?.retention ?? <Pending label="how long enquiries are kept" />}</p>
          <p>The services that deliver and store our email keep their own copies and records for periods they set.</p>
        </Part>

        <Part title="Your rights">
          <p>
            You may ask what we hold about you, ask us to correct or delete it, object to its use or withdraw your
            consent. Write to us at the address above.
          </p>
        </Part>

        <Part title="Complaints">
          <p>
            If you are unhappy with how we handle your information, tell us first. You may also complain to the Data
            Protection Commission of Ghana.
          </p>
        </Part>
      </div>
    </>
  )
}
