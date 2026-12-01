// Lists every piece of drafted copy in docs/content-approval.md so the company can sign it off.
// Ticked boxes are kept when the file is generated again, as long as the wording is unchanged.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { about } from '../src/content/about.ts'
import { home } from '../src/content/home.ts'
import { pages } from '../src/content/pages.ts'
import { sectors } from '../src/content/sectors.ts'
import { services } from '../src/content/services.ts'

const target = new URL('../docs/content-approval.md', import.meta.url)
const ticked = new Set(
  existsSync(target)
    ? [...readFileSync(target, 'utf8').matchAll(/^- \[x\] (.+)$/gim)].map((match) => match[1].trim())
    : [],
)
const box = (text) => `- [${ticked.has(text) ? 'x' : ' '}] ${text}`
const section = (title, lines) => `## ${title}\n\n${lines.map(box).join('\n')}\n`

const sections = [
  section('Homepage', [home.heroLead, ...Object.values(home.headings), home.ctaBody]),
  section(
    'Page titles and openings',
    Object.entries(pages).flatMap(([page, copy]) => Object.values(copy).map((text) => `${page}: ${text}`)),
  ),
  section('Values', about.values.map((v) => `${v.name}: ${v.detail}`)),
  section('Approach', about.approach.map((a) => `${a.name}: ${a.detail}`)),
  ...services.map((s) =>
    section(s.title, [s.intro, ...s.problems.map((p) => `Problem: ${p}`), ...s.benefits.map((b) => `Benefit: ${b}`)]),
  ),
  ...sectors.map((s) => section(`Sector: ${s.name}`, [s.challenge, ...s.solutions.map((x) => `Solution: ${x}`)])),
  section('Legal', ['Privacy page reviewed by a person qualified to advise on the Data Protection Act, 2012 (Act 843)']),
]

writeFileSync(
  target,
  `# Content approval

This wording was drafted for the website and is not the company's own. Tick each line once approved.
Change wording in \`src/content/\`, then run \`node scripts/content-approval.mjs\`.

${sections.join('\n')}`,
)
console.log(`wrote ${sections.length} sections`)
