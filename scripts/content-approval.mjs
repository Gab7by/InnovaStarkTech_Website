// Lists every piece of drafted copy in docs/content-approval.md so the company can sign it off.
// Ticked boxes are kept when the file is generated again, as long as the wording is unchanged.
// Run with: npm run content:approval
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { about } from '../src/content/about.ts'
import { home } from '../src/content/home.ts'
import { pages } from '../src/content/pages.ts'
import { projects } from '../src/content/projects.ts'
import { sectors } from '../src/content/sectors.ts'
import { services } from '../src/content/services.ts'
import { approvalSections, renderApproval } from '../src/lib/approval.ts'

const target = new URL('../docs/content-approval.md', import.meta.url)
const earlier = existsSync(target) ? readFileSync(target, 'utf8') : ''
const sections = approvalSections({ home, pages, about, services, sectors, projects })

writeFileSync(target, renderApproval(sections, earlier))
console.log(`wrote ${sections.length} sections`)
