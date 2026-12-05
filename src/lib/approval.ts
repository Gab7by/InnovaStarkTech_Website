// Used by scripts/content-approval.mjs, which Node runs directly: only relative, type-only imports here.
import type { about } from '../content/about'
import type { home } from '../content/home'
import type { pages } from '../content/pages'
import type { sectors as sectorList } from '../content/sectors'
import type { services as serviceList } from '../content/services'
import type { Project } from '../content/types'

export type ApprovalContent = {
  home: typeof home
  pages: typeof pages
  about: typeof about
  services: typeof serviceList
  sectors: typeof sectorList
  projects: Project[]
}

export type ApprovalSection = { title: string; lines: string[] }

function projectLines(project: Project): string[] {
  const product = project.product

  return [
    project.summary,
    project.description,
    `Problem: ${project.problem}`,
    `Solution: ${project.solution}`,
    `Contribution: ${project.contribution}`,
    ...project.features.map((feature) => `Feature: ${feature}`),
    ...(project.platformNote ? [`Note: ${project.platformNote}`] : []),
    ...(project.technologies ?? []).map((technology) => `Technology: ${technology}`),
    ...(product
      ? [
          `Teaser heading: ${product.teaser.heading}`,
          `Teaser: ${product.teaser.lead}`,
          ...product.teaser.highlights.map((highlight) => `Teaser highlight: ${highlight}`),
          `Capabilities heading: ${product.capabilitiesHeading}`,
          `Closing heading: ${product.closing.heading}`,
          `Closing: ${product.closing.body}`,
          ...product.groups.flatMap((group) => [
            `Group: ${group.title}. ${group.summary}`,
            ...group.items.map((item) => `Group item: ${item}`),
          ]),
          ...product.steps.map((step) => `Step: ${step.name}. ${step.detail}`),
          `Pricing heading: ${product.pricing.title}`,
          ...product.pricing.points.map((point) => `Pricing point: ${point}`),
          `Pricing: ${product.pricing.note}`,
          ...(product.pricing.link ? [`Pricing link: ${product.pricing.link.label}`] : []),
          `Records heading: ${product.records.title}`,
          ...product.records.points.map((point) => `Records: ${point}`),
        ]
      : []),
  ]
}

/** Every piece of drafted wording, grouped so the company can sign it off section by section. */
export function approvalSections({ home, pages, about, services, sectors, projects }: ApprovalContent): ApprovalSection[] {
  return [
    { title: 'Homepage', lines: [home.heroLead, ...Object.values(home.headings), home.ctaBody, home.sectorAction] },
    {
      title: 'Page titles and openings',
      lines: Object.entries(pages).flatMap(([page, copy]) => Object.values(copy).map((text) => `${page}: ${text}`)),
    },
    { title: 'Values', lines: about.values.map((value) => `${value.name}: ${value.detail}`) },
    { title: 'Approach', lines: about.approach.map((step) => `${step.name}: ${step.detail}`) },
    ...services.map((service) => ({
      title: service.title,
      lines: [
        service.intro,
        ...service.problems.map((problem) => `Problem: ${problem}`),
        ...service.benefits.map((benefit) => `Benefit: ${benefit}`),
      ],
    })),
    ...sectors.map((sector) => ({
      title: `Sector: ${sector.name}`,
      lines: [sector.challenge, ...sector.solutions.map((solution) => `Solution: ${solution}`)],
    })),
    ...projects.map((project) => ({ title: `Project: ${project.name}`, lines: projectLines(project) })),
    {
      title: 'Legal',
      lines: ['Privacy page reviewed by a person qualified to advise on the Data Protection Act, 2012 (Act 843)'],
    },
  ]
}

/** The markdown file. A tick stays only while its exact wording is unchanged. */
export function renderApproval(sections: ApprovalSection[], earlier: string): string {
  const ticked = new Set([...earlier.matchAll(/^- \[x\] (.+)$/gim)].map((match) => match[1].trim()))
  const box = (text: string) => `- [${ticked.has(text) ? 'x' : ' '}] ${text}`
  const body = sections.map((section) => `## ${section.title}\n\n${section.lines.map(box).join('\n')}\n`).join('\n')

  return `# Content approval

This wording was drafted for the website and is not the company's own. Tick each line once approved.
Change wording in \`src/content/\`, then run \`npm run content:approval\`.

${body}`
}
