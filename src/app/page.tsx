import { CtaBand } from '@/components/sections/cta-band'
import { Direction } from '@/components/sections/direction'
import { FeaturedProjects } from '@/components/sections/featured-projects'
import { Hero } from '@/components/sections/hero'
import { Intro } from '@/components/sections/intro'
import { SectorList } from '@/components/sections/sector-list'
import { ServiceGrid } from '@/components/sections/service-grid'
import { ProductFeature } from '@/components/sections/product-feature'
import { WhyUs } from '@/components/sections/why-us'
import { Section } from '@/components/ui/section'
import { about } from '@/content/about'
import { home } from '@/content/home'
import { pages } from '@/content/pages'
import { projects } from '@/content/projects'
import { sectors } from '@/content/sectors'
import { services } from '@/content/services'
import { flagshipOf } from '@/lib/projects'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({ title: pages.home.title, description: home.heroLead, path: '/' })

export default function HomePage() {
  const flagship = flagshipOf(projects)

  return (
    <>
      <Hero />
      <Intro />

      <Section labelledBy="services-title">
        <h2 id="services-title" className="text-h2">
          {home.headings.services}
        </h2>
        <div className="mt-10">
          <ServiceGrid services={services} />
        </div>
      </Section>

      <Section labelledBy="sectors-title">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <h2 id="sectors-title" className="text-h2 lg:sticky lg:top-28">
              {home.headings.sectors}
            </h2>
          </div>
          <SectorList sectors={sectors} />
        </div>
      </Section>

      <Section labelledBy="why-title">
        <h2 id="why-title" className="text-h2">
          {home.headings.why}
        </h2>
        <div className="mt-10">
          <WhyUs items={about.values} />
        </div>
      </Section>

      {flagship && <ProductFeature project={flagship} />}
      <FeaturedProjects projects={projects} />
      <Direction />
      <CtaBand />
    </>
  )
}
