# InnovaStark Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the InnovaStark Technologies corporate website in the "Night Orbit" design, ending in a deployable, tested Next.js site.

**Architecture:** Next.js App Router with every page statically generated from typed content files. One inline SVG supplies the brand visual. The only server logic is a contact Server Action built from small injectable functions (validate, rate limit, send).

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, zod, Resend, Vercel Firewall, Vitest, Playwright, axe, Lighthouse CI.

**Spec:** `docs/superpowers/specs/2026-12-01-innovastark-website-design.md`

## Global Constraints

- Exact pins: `next` 16.4.6, `react` and `react-dom` 19.3.1, `typescript` 6.0.3, `tailwindcss` and `@tailwindcss/postcss` 4.3.5, `zod` 4.6.7, `resend` 6.41.0, `@vercel/firewall` 1.2.6, `server-only` 0.0.1.
- Dev pins: `eslint` 10.16.0, `typescript-eslint` 8.74.0, `@next/eslint-plugin-next` 16.4.6, `eslint-plugin-react-hooks` 7.1.1, `vitest` 5.1.2, `vite` 8.4.0, `@playwright/test` 1.65.1, `@axe-core/playwright` 4.14.1, `@lhci/cli` 0.16.1, `@types/node` 24.19.4, `@types/react` 19.3.3, `@types/react-dom` 19.3.0. Anything else: `npm install --save-exact`.
- Node `24.x`. npm only. No animation library, database or CMS.
- `design-md/` stays unchanged and is excluded from TypeScript, ESLint and Tailwind.
- Dark theme only (`color-scheme: dark`). Orange `#FA8D0C` only on primary buttons (text colour `#05041A`), the arc, focus rings (2px, offset 2px) and link hover. No white text on orange.
- The orbit gradient is the only gradient. No SVG or CSS blur filters. No kente patterns or flag colours.
- Unbounded for `h1` and `h2` only (500 or 600). Source Sans 3 for everything else, body 17px, smallest text 15px. Subsets `latin`, `latin-ext`.
- All motion sits inside `@media (prefers-reduced-motion: no-preference)`; the default state is the finished drawing; load animation ends within 5 seconds. The `h1` never starts at opacity 0.
- Touch targets at least 44px. Container 1200px, gutter 20px below 640px and 32px above.
- Never invent clients, metrics, testimonials, contact details or registrations. A missing value is `undefined`.
- Load the `frontend-design:frontend-design` skill before Tasks 3, 4, 6 and 7. Do not use the taste skill.
- Smooth scrolling (`scroll-behavior: smooth`) only under `prefers-reduced-motion: no-preference`.
- Headline copy is fixed: "We don't just build software. We solve real problems."
- No per-section eyebrow labels.
- Commit locally after each task on `feat/website`. Never push, deploy or change a hosted service without asking.
- End every commit message with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.

## Review Focus

1. A name or organisation containing line breaks: the email subject stays on one line (Task 9).
2. A failed or rate-limited send: the typed message stays in the form and other contact routes show (Task 9).
3. A double submit of the same enquiry: one email, through a stable idempotency key and a disabled button (Task 9).
4. A 320px screen with a long headline or long product name: no horizontal scrolling (Tasks 4, 6, 8).
5. A mobile visitor without JavaScript: menu opens and the form submits (Tasks 4, 9).

---

### Task 1: Repository hygiene

**Files:** Create `.gitignore`, `.nvmrc`. Delete `.playwright-mcp/`.

- [ ] **Step 1:** Create `.gitignore` covering `.playwright-mcp/`, `node_modules/`, `.next/`, `out/`, `.env*` (with `!.env.example`), `.vercel/`, `.taste-skill/`, `.impeccable/`, `test-results/`, `playwright-report/`, `.lighthouseci/`, `next-env.d.ts`, `*.tsbuildinfo`. Create `.nvmrc` containing `24`.
- [ ] **Step 2:** Remove `.playwright-mcp/` (written by the research browser in this project).
- [ ] **Step 3:** Run `git status --short`. Expected: only `.gitignore`, `.nvmrc` and docs.
- [ ] **Step 4:** Commit `chore: add ignore rules and node version`.

### Task 2: Scaffold and tooling

**Files:** Create `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `vitest.config.mts`, `vercel.json`, `src/app/{layout.tsx,page.tsx,globals.css}`, `tests/unit/smoke.test.ts`.

**Interfaces — Produces:** scripts `dev`, `build`, `start`, `lint` (`eslint .`), `typecheck` (`next typegen && tsc --noEmit`), `test` (`vitest run`), `test:e2e` (`playwright test`), `lhci` (`lhci autorun`). Import alias `@/*` → `src/*`.

- [ ] **Step 1:** Write `package.json` by hand and install the pinned packages (`create-next-app` refuses a non-empty folder).
- [ ] **Step 2:** Configure: `tsconfig` strict, excluding `design-md`; ESLint flat config ignoring `design-md/**`, `.next/**`; `globals.css` starting `@import "tailwindcss" source(none); @source "../";`; `vercel.json` `{ "regions": ["lhr1"] }`; Vitest node environment with the `@` alias.
- [ ] **Step 3:** Write `tests/unit/smoke.test.ts` asserting `process.versions.node.startsWith('24.')`.
- [ ] **Step 4:** Run `npm run typecheck && npm run lint && npm test && npm run build`. Expected: all pass.
- [ ] **Step 5:** Add a temporary `<img>` to `page.tsx`, run `npm run lint`, expect `@next/next/no-img-element`, remove it. If ESLint 10 fails to load the plugins, switch to `eslint` 9.39.5 with `eslint-config-next` and record why in the commit.
- [ ] **Step 6:** Commit `chore: scaffold Next.js project`.

### Task 3: Design tokens, fonts and primitives

**Files:** Create `src/lib/{theme.ts,contrast.ts}`, `src/components/ui/{button-link.tsx,card.tsx,section.tsx}`. Modify `globals.css`, `layout.tsx`. Test `tests/unit/theme.test.ts`.

**Interfaces — Produces:**
- `colors` (keys `canvas, surface1, surface2, navy, ink, inkMuted, inkSubtle, orange, orangeHover, error, success, line, lineStrong`)
- `contrastRatio(a: string, b: string): number`
- `ButtonLink({ href, variant: 'primary'|'secondary', children })`, `Card({ href?, children })`, `Section({ id?, labelledBy?, tone?: 'canvas'|'navy', children })`
- Tailwind colour names `canvas, surface-1, surface-2, navy, ink, ink-muted, ink-subtle, orange, orange-hover, error, success, line, line-strong`; text classes `text-display, text-h2, text-h3, text-lead`

- [ ] **Step 1:** Write failing tests:

```ts
expect(colors).toMatchObject({ canvas: '#05041A', surface1: '#0C0A29', surface2: '#141238', navy: '#060056',
  ink: '#F4F4FA', inkMuted: '#BDBCD8', inkSubtle: '#9493B8', orange: '#FA8D0C', orangeHover: '#FFA436',
  error: '#FF9B9B', success: '#5FD6A0', line: '#26244C', lineStrong: '#6E6CA3' })
for (const fg of [colors.ink, colors.inkMuted, colors.inkSubtle, colors.orange, colors.error, colors.success])
  for (const bg of [colors.canvas, colors.surface1, colors.surface2])
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(4.5)
expect(contrastRatio(colors.canvas, colors.orange)).toBeGreaterThanOrEqual(4.5)
expect(contrastRatio(colors.lineStrong, colors.surface2)).toBeGreaterThanOrEqual(3)
// every colour value also appears in globals.css
for (const hex of Object.values(colors)) expect(css.toUpperCase()).toContain(hex)
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL, modules missing.
- [ ] **Step 3:** Implement. Type scale: display `clamp(1.875rem, 1.1rem + 3.3vw, 3.5rem)` / 1.12 / -0.02em / 600; h2 `clamp(1.5rem, 1.1rem + 1.6vw, 2.5rem)` / 1.18 / -0.015em / 500; h3 20–24px / 1.25 / 700; lead 18–21px / 1.55; body 17px / 1.6. Section padding `clamp(4rem, 8vw, 8rem)`. Radius: pill buttons, 16px cards, 8px fields. Easing `cubic-bezier(.2,.7,.2,1)`, durations 150/250/600ms. Fonts through `next/font/google` as CSS variables. `<html lang="en-GH">`.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** In the dev server render `Ɛyɛ ɔ ŋ ɖ ƒ ɣ ʋ ₵250` in both fonts; screenshot and confirm no fallback glyphs.
- [ ] **Step 6:** Commit `feat: add design tokens, fonts and primitives`.

### Task 4: Header, footer and hero orbit (ends with your approval)

**Files:** Create `src/content/{types.ts,site.ts}`, `src/lib/{env.ts,nav.ts}`, `src/components/layout/{header.tsx,mobile-menu.tsx,footer.tsx,logo.tsx}`, `src/components/ui/pending.tsx`, `src/components/orbit/{orbit.tsx,africa-path.ts,arc-path.ts}`, `src/components/sections/hero.tsx`, `scripts/build-africa-path.mjs`, `playwright.config.ts`. Test `tests/unit/{nav,orbit}.test.ts(x)`, `tests/e2e/shell.spec.ts`.

**Interfaces — Produces:**
- `type Site = { name: string; url?: string; email?: string; phone?: string; whatsapp?: string; address?: string; socials: { label: string; href: `https://${string}` }[]; logo?: { src: string; width: number; height: number }; controller?: { legalName: string; address?: string; dpcRegistration?: string; retention?: string } }`; `export const site: Site`
- `isProduction(env?: NodeJS.ProcessEnv): boolean` — `VERCEL_ENV === 'production'`
- `Pending({ label })` — marked chip; renders `null` in production
- `navItems(projectCount: number): { label: string; href: string }[]` — Services, Industries, Projects, About
- `Orbit({ variant: 'hero'|'band'|'lost' })`; `AFRICA_PATH`, `GHANA_POINT: {x:number;y:number}`, `AFRICA_VIEWBOX`; `ARC` (one constant describing the ellipse, tilt -18°)

- [ ] **Step 1:** Write failing tests: `navItems(0)` has no `/projects`; `navItems(1)` order is `['/services','/industries','/projects','/about']`; `AFRICA_PATH.length < 8000`; `renderToStaticMarkup(<Orbit variant="hero"/>)` is under 12288 bytes, contains exactly one `linearGradient`, no `<filter`, and `aria-hidden="true"`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** `build-africa-path.mjs`: dev dependencies `world-atlas`, `topojson-client`, `d3-geo`; merge African countries by ISO numeric id (add Somaliland by name), project to a 400×440 box, drop islands smaller than Madagascar, write `africa-path.ts`. Ghana point from longitude -1.2, latitude 7.9.
- [ ] **Step 4:** Implement `Orbit`: back half of ellipse behind the continent (dim), front half over it; continent fill `#060056`, 1px `line-strong` stroke; orange point on Ghana without a label; glow as a wider low-opacity second stroke; one draw (`pathLength="1"`, `stroke-dashoffset`) and one comet pass.
- [ ] **Step 5:** Implement header (sticky; blur and hairline after scroll with solid fallback; CTA "Book a consultation" → `/contact`), mobile menu as `<dialog popover>` opened by `popovertarget` and closed on route change, footer (pages, services, present contact details, socials, privacy, year), `Logo` (client file if `site.logo`, else company name as text), and `Hero`. Hero sub-line: "Secure, scalable web and mobile software for healthcare, education, agriculture and small businesses in Ghana." Buttons "Book a consultation" → `/contact`, "Explore our services" → `/services`. Text sits above the linework, never over it.
- [ ] **Step 6:** Write `shell.spec.ts` (Playwright projects `chromium`, `webkit`, `mobile`): at 320px `scrollWidth <= clientWidth`; with `javaScriptEnabled: false` the menu button reveals the Services link; with `reducedMotion: 'reduce'` `document.getAnimations().length === 0`; otherwise every animation's `endTime <= 5000`.
- [ ] **Step 7:** Run `npx playwright install chromium webkit`, then `npm test && npm run test:e2e`. Expected: PASS.
- [ ] **Step 8:** Screenshot at 360, 768, 1440. **Stop and ask the user to approve the hero.** Fallback font if Unbounded is rejected: Onest.
- [ ] **Step 9:** Commit `feat: add site shell and orbit hero`.

### Task 5: Content model and validation

**Files:** Create `src/content/{services.ts,sectors.ts,about.ts,home.ts,projects.ts}`, `src/lib/validate-content.ts`, `docs/content-approval.md`. Modify `types.ts`. Test `tests/unit/content.test.ts`.

**Interfaces — Produces:**
- `type ServiceSlug = 'custom-software'|'data-analytics'|'healthtech'|'agritech'|'edtech'|'small-business'`
- `type SectorId = 'healthcare'|'education'|'agriculture'|'small-business'`
- `type Service = { slug: ServiceSlug; title: string; summary: string; intro: string; problems: string[]; benefits: string[]; sectors: SectorId[] }`
- `type Sector = { id: SectorId; name: string; challenge: string; solutions: string[]; services: ServiceSlug[] }`
- `type Shot = { src: StaticImageData; alt: string; device: 'desktop'|'mobile' }`
- `type Project = { slug: string; name: string; summary: string; description: string; sector: SectorId; services: ServiceSlug[]; screenshots: [Shot, ...Shot[]]; links: { label: string; href: `https://${string}` }[]; featured?: boolean; year?: number }`
- exports `services`, `sectors`, `about`, `home`, `projects: Project[]` (starts empty)
- `validateContent(c: { services: Service[]; sectors: Sector[]; projects: Project[] }): string[]`

**Fixed copy (verbatim, from the client):**

- Service titles and summaries:
  - Custom Software Development: "Building tailored web applications, mobile applications, business management systems, and other digital solutions."
  - Data Analytics & Business Intelligence: "Helping organisations transform raw data into meaningful insights for better decision-making."
  - HealthTech Solutions: "Developing digital healthcare solutions that improve healthcare delivery, laboratory operations, patient management, and access to healthcare services."
  - AgriTech Solutions: "Leveraging technology and data to improve agricultural productivity, efficiency, and access to information."
  - EdTech Solutions: "Creating digital learning platforms, educational management systems, and tools that improve teaching and learning."
  - Digital Solutions for Small Businesses: "Helping small businesses streamline operations, improve customer engagement, establish an online presence, and grow through technology."
- Introduction: "At InnovaStark Technologies, we believe technology should solve real problems that people face every day." / "We focus on understanding some of Ghana's most pressing challenges, particularly in healthcare, education, agriculture, and small businesses, and developing practical software solutions to address them." / "We are passionate about creating digital tools that make life easier, improve access to essential services, and help individuals and organisations grow." / "By combining technological innovation with a deep understanding of local needs, InnovaStark Technologies is committed to making a meaningful impact and contributing to a better, more connected future for Ghana and beyond."
- Philosophy: "We don't just build software; we solve real problems." / "At InnovaStark Technologies, we develop smart, practical, and scalable technology solutions tailored to real-world challenges, particularly within the Ghanaian and African markets." / "Our solutions are designed to be simple, effective, user-friendly, and impactful."
- Mission: "To identify Ghana's most pressing challenges across healthcare, education, agriculture, and small businesses, and develop innovative, secure, and scalable web and mobile software solutions that empower businesses, improve service delivery, and drive sustainable national development."
- Vision: "To become Ghana's leading problem-solving technology company, transforming critical sectors through digital innovation and positioning Ghana as a hub for impactful, globally competitive software solutions."
- Home headings: "Software that starts with the problem." / "What we build" / "Four sectors Ghana depends on" / "How we work for you" / "Products we've launched" / "Where we're headed" / "Have a problem worth solving?" with "Tell us what is slowing your organisation down."

**Drafted copy (needs approval):** each service gets an intro, 3 problems and 3 benefits; each sector a challenge and 3 solutions; values "Problem first", "Secure by design", "Built to scale", "Rooted in Ghana"; approach "Understand", "Design", "Build", "Support". No statistics or claims of past work.

- [ ] **Step 1:** Write failing tests: 6 services, 4 sectors, `validateContent(real)` returns `[]`; summaries and mission equal the strings above; fixtures with a duplicate slug, empty `alt`, `http://` link, unknown service reference, or the text "lorem", "TODO" or "example.com" each return a non-empty list.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement the content and validator. List every drafted string in `docs/content-approval.md` with an unchecked box.
- [ ] **Step 4:** Run `npm test && npm run typecheck`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: add typed site content`.

### Task 6: Homepage

**Files:** Create `src/components/sections/{intro,service-grid,sector-list,why-us,featured-projects,project-card,direction,cta-band}.tsx`. Modify `src/app/page.tsx`. Test `tests/unit/featured.test.tsx`, `tests/e2e/home.spec.ts`, `tests/fixtures/projects.ts`.

**Interfaces — Produces:** `FeaturedProjects({ projects }: { projects: Project[] })` returns `null` for an empty list and shows `featured` items, or the first two when none is flagged; `ProjectCard({ project, priority? })`; `ServiceGrid({ services })`; `CtaBand()`.

- [ ] **Step 1:** Write failing tests: empty list renders `''`; one fixture renders its name and alt text; `home.spec.ts` asserts one `h1` with the fixed headline, section headings in the spec order, no overflow at 320px and zero axe violations.
- [ ] **Step 2:** Run tests. Expected: FAIL.
- [ ] **Step 3:** Implement sections to the spec's homepage table. Services 1/2/3 columns (below 640px, 640px, 1024px). Scroll reveals use `animation-timeline: view()` inside `@supports`, content visible without it.
- [ ] **Step 4:** Run `npm test && npm run test:e2e`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: build homepage`.

### Task 7: About, Services and Industries

**Files:** Create `src/app/{about,services,services/[slug],industries}/page.tsx`, `src/app/{not-found.tsx,error.tsx,template.tsx}`, `src/components/illustrations/sector-art.tsx`. Test `tests/e2e/pages.spec.ts`.

**Interfaces — Produces:** `SectorArt({ sector }: { sector: SectorId })` — original line SVG in the orbit style; Industries anchors `#healthcare`, `#education`, `#agriculture`, `#small-business`.

- [ ] **Step 1:** Write failing `pages.spec.ts`: `/about`, `/services`, `/industries` and all six slug pages return 200 with one `h1` and zero axe violations; `/services/nope` returns 404; every internal link found resolves.
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Implement. Slug pages: `generateStaticParams`, `dynamicParams = false`, CTA to `/contact?topic=<slug>`. Industries covers sector problems and links to services without repeating their copy. `template.tsx` animates a small translate only.
- [ ] **Step 4:** Run `npm run build && npm run test:e2e`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: add about, services and industries pages`.

### Task 8: Projects

**Files:** Create `src/app/projects/page.tsx`, `src/components/sections/project-list.tsx`, `src/content/images/projects/README.md`. Test `tests/unit/projects.test.tsx`.

**Interfaces — Consumes:** `ProjectCard`, `projects`. **Produces:** `ProjectList({ projects })`.

- [ ] **Step 1:** Write failing tests: 0 projects renders "Our launched products will appear here soon." with a contact link; 1 and 5 fixtures render that many articles; a 60-character unbroken name gets a wrapping class (`break-words`).
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement. With zero projects the page is `noindex`. The README gives the add-a-project steps. App code never imports `tests/fixtures`.
- [ ] **Step 4:** If the user has sent product details, add them to `projects.ts` with their screenshots. Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: add projects page`.

### Task 9: Contact pipeline

**Files:** Create `src/lib/contact/{schema.ts,rate-limit.ts,send.ts,submit.ts}`, `src/app/contact/{page.tsx,actions.ts}`, `src/components/forms/contact-form.tsx`, `.env.example`. Modify `playwright.config.ts` (web server environment: `CONTACT_TRANSPORT=fake` and dummy `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`). Test `tests/unit/contact.test.ts`, `tests/e2e/contact.spec.ts`.

**Interfaces — Produces:**
- `topics`: the six slugs plus `'partnership'`, `'other'`; `contactSchema`; `type ContactInput`
- Fields: `name` 2–100, `email` ≤254, `phone?` ≤30, `organisation?` ≤120, `topic`, `message` 20–4000, `consent` `'on'`; honeypot `website`
- `type ContactState = { status: 'idle' } | { status: 'sent' } | { status: 'invalid'; errors: Partial<Record<keyof ContactInput, string>>; values: Record<string,string> } | { status: 'limited'|'failed'|'unconfigured'; values: Record<string,string> }`
- `type MailEnv = { apiKey: string; to: string; from: string }`; `readMailEnv(env?): MailEnv | null` from `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`
- `type Mail = { from: string; to: string; replyTo: string; subject: string; text: string; idempotencyKey: string }`; `type Transport = (mail: Mail) => Promise<{ error: { message: string } | null }>`
- `buildMail(input: ContactInput, env: MailEnv): Mail` — key `contact/<sha256 of email + "|" + message>`
- `getTransport(env: MailEnv, processEnv?): Transport` — fake only if `CONTACT_TRANSPORT === 'fake'` and `VERCEL !== '1'`; a message containing `[fail]` makes the fake return an error
- `checkContactLimit(headers: Headers, deps?: { check?: typeof checkRateLimit; onVercel?: boolean }): Promise<'allowed'|'limited'>`
- `submitContact(form: FormData, deps: { env: MailEnv | null; limit: () => Promise<'allowed'|'limited'>; transport: (env: MailEnv) => Transport }): Promise<ContactState>`
- `sendEnquiry(prev: ContactState, form: FormData): Promise<ContactState>` (`'use server'`)

- [ ] **Step 1:** Write failing unit tests:
  - honeypot filled → `sent`, transport and limiter not called
  - short message → `invalid`, `values.message` preserved, limiter not called
  - limiter `limited` → `limited` with values; transport not called
  - `env: null` → `unconfigured`
  - transport returns an error, or throws → `failed` with values
  - success → `sent`
  - `buildMail` with `name: "A\r\nBcc: x@y.z"` → `subject` matches `/^[^\r\n]+$/`; `replyTo` is the visitor; `from` is the env value
  - same input twice → same `idempotencyKey`; different message → different key
  - limiter: `rateLimited: true` or `error: 'blocked'` → `limited`; `error: 'not-found'` → `allowed` and `console.error` called; thrown error → `allowed`; off Vercel → `check` not called
  - `getTransport` with `VERCEL: '1'` and `CONTACT_TRANSPORT: 'fake'` does not return the fake
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement in order honeypot → zod → env → rate limit → send. Rule id `contact-form`, timeout 1000ms; verify the option names against the installed `@vercel/firewall` types. Plain-text mail. Never log field values. `serverActions.bodySizeLimit: '64kb'`.
- [ ] **Step 4:** Implement page and form with `useActionState`: visible labels, values fed back as `defaultValue`, button disabled while pending, `aria-live` status with focus moved to it, `?topic=` applied in an effect from `window.location.search` (unknown value → `other`), so the server HTML holds the whole form. Beside the form: email, phone, `wa.me` link, socials (each only if present, else `Pending`) and a partnership block.
- [ ] **Step 5:** Write `contact.spec.ts` (fake transport): keyboard-only submit succeeds; `javaScriptEnabled: false` submit succeeds; `[fail]` keeps the message text; `?topic=nonsense` selects `other`; `?topic=agritech` selects it; zero axe violations.
- [ ] **Step 6:** Run `npm test && npm run test:e2e`. Expected: PASS.
- [ ] **Step 7:** Commit `feat: add contact form with Resend delivery`.

### Task 10: Privacy page

**Files:** Create `src/app/privacy/page.tsx`. Modify `docs/content-approval.md`. Test: add `/privacy` to `pages.spec.ts`.

- [ ] **Step 1:** Add the route to `pages.spec.ts` and assert headings: Who we are, What we collect, Why we use it, Who processes it, Transfers outside Ghana, How long we keep it, Your rights, Complaints. Run: FAIL.
- [ ] **Step 2:** Implement for the Data Protection Act, 2012 (Act 843): recipients Resend, Vercel and the mail provider; complaints to the Data Protection Commission. Controller name and retention come from `site.controller` (else `Pending`); registration line only if present. Mark for legal review in the approval file.
- [ ] **Step 3:** Run `npm run test:e2e`. Expected: PASS. Commit `feat: add privacy page`.

### Task 11: SEO

**Files:** Create `src/lib/{seo.ts,jsonld.ts}`, `src/app/{sitemap.ts,robots.ts,opengraph-image.tsx,icon.svg}`, `src/assets/fonts/` (one static font file). Modify every `page.tsx`. Test `tests/unit/seo.test.ts`, `tests/e2e/seo.spec.ts`.

**Interfaces — Produces:** `siteUrl(env?): string` (`SITE_URL`, else `http://localhost:3000`); `buildMetadata({ title, description, path, noindex? }): Metadata`; `sitemapEntries(projectCount: number, base: string): MetadataRoute.Sitemap`; `organizationLd(site)`, `serviceLd(service, base)`, `breadcrumbLd(items, base)`, `serialiseLd(data: object): string`.

- [ ] **Step 1:** Write failing tests: `sitemapEntries(0, base)` has 12 URLs and omits `/projects` (`/`, `/about`, `/services`, six slugs, `/industries`, `/contact`, `/privacy`); `sitemapEntries(1, base)` has 13; `serialiseLd({a:'</script>'})` contains `<`; `organizationLd` omits absent fields. E2E: titles and descriptions unique across routes, one canonical each, JSON-LD parses.
- [ ] **Step 2:** Run: FAIL. **Step 3:** Implement; non-production is `noindex` and disallowed in robots. **Step 4:** Run: PASS.
- [ ] **Step 5:** Commit `feat: add SEO metadata and structured data`.

### Task 12: Security headers and launch gate

**Files:** Create `src/lib/{security-headers.ts,launch-gate.ts}`. Modify `next.config.ts`. Test `tests/unit/security.test.ts`, `tests/e2e/headers.spec.ts`.

**Interfaces — Produces:** `securityHeaders({ dev, vercel }: { dev: boolean; vercel: boolean }): { key: string; value: string }[]`; `missingLaunchInputs(site: Site, env: NodeJS.ProcessEnv): string[]`. Both import only relative paths so `next.config.ts` can load them.

CSP: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`. Add `'unsafe-eval'` to scripts in dev only and `upgrade-insecure-requests` on Vercel only. Also `Strict-Transport-Security: max-age=63072000`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`, `Cross-Origin-Opener-Policy: same-origin`. `poweredByHeader: false`.

Required for production: `SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `site.email`, `site.logo`, `site.controller.legalName`, `site.controller.retention`.

- [ ] **Step 1:** Write failing tests: dev has `unsafe-eval`, production does not; each required input removed appears in the missing list; complete input returns `[]`; E2E checks headers on `/` and no CSP console errors on every route.
- [ ] **Step 2:** Run: FAIL. **Step 3:** Implement; `next.config.ts` throws when `VERCEL_ENV === 'production'` and the list is non-empty. **Step 4:** Run: PASS.
- [ ] **Step 5:** Run `VERCEL_ENV=production npm run build`. Expected: fails, naming the missing inputs.
- [ ] **Step 6:** Commit `feat: add security headers and launch gate`.

### Task 13: CI and performance budgets

**Files:** Create `.github/workflows/ci.yml`, `lighthouserc.cjs`, `README.md`.

- [ ] **Step 1:** `lighthouserc.cjs` on `/`, `/services`, `/contact`, mobile: performance ≥0.95, accessibility 1, best practices ≥0.95, LCP ≤2000ms, CLS ≤0.05, TBT ≤150ms. SEO 1 only with indexing enabled for the run.
- [ ] **Step 2:** Workflow on pull requests: `npm ci`, typecheck, lint, test, build, Playwright install, e2e, lhci.
- [ ] **Step 3:** README: setup, environment variables, adding a project, adding contact details and logo, firewall rule `contact-form` (5 per 600s per IP, fixed window), Resend DNS.
- [ ] **Step 4:** Run `npm run lhci` locally. Expected: assertions pass; fix regressions before continuing.
- [ ] **Step 5:** Commit `ci: add checks and performance budgets`.

### Task 14: Design review

- [ ] **Step 1:** Run Impeccable `critique`, `audit` and `polish` on every route (first use downloads its engine, covered by the spec approval).
- [ ] **Step 2:** Review at 360, 768 and 1440, reduced motion on and off; fix material findings.
- [ ] **Step 3:** Re-run typecheck, lint, test, e2e, lhci. Expected: PASS. Commit `style: apply design review fixes`.

### Task 15: Preview and launch (each step needs your permission or action)

- [ ] **Step 1:** Ask before pushing `feat/website` and opening a pull request.
- [ ] **Step 2:** Ask before creating the Vercel preview; set environment variables; create the firewall rule.
- [ ] **Step 3:** User adds Resend DNS records (SPF, DKIM, DMARC).
- [ ] **Step 4:** On the preview: real enquiry arrives with correct reply-to; sixth submit is blocked; `curl -I` shows headers.
- [ ] **Step 5:** Manual checks: keyboard, screen reader, 200% zoom, real Android on a slow network; `docs/content-approval.md` fully ticked; no `Pending` chips in a production build.
