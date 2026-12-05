# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show three real projects (Miss Betty Imports, ClinisLab, The Menorah) with detail pages, a richer ClinisLab product page and a homepage and menu presence for ClinisLab, in a structure where a new project is one typed entry plus images.

**Architecture:** All content stays in typed files under `src/content/`. Pure helpers in `src/lib/` decide ordering, filtering, menu state and sitemap entries; components are thin. Stage A builds everything with the project list still empty (the live site is unchanged). Stage B captures real screenshots and fills in the three entries.

**Tech Stack:** As the existing site (Next.js 16, TypeScript 6, Tailwind v4, Vitest, Playwright, axe, Lighthouse CI) plus `sharp` (pinned dev dependency) for image checks and optimisation.

**Spec:** `docs/superpowers/specs/2026-12-05-portfolio-design.md`

## Global Constraints

- Everything in `docs/superpowers/plans/2026-12-01-innovastark-website.md` Global Constraints still applies (pins, dark theme, orange only on primary buttons/arc/focus, no fade-in on text, 44px targets, 320px without sideways scroll, reduced motion respected, never invent clients, metrics, contact details or claims).
- Add `sharp` as an exact pinned dev dependency (`npm install --save-exact --save-dev sharp`). No other new dependency.
- Branch `feat/portfolio` (already cut from `main`). Local commit per task, ending with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`. Never push, deploy or change a hosted service without asking.
- `src/content/projects.ts` may contain only `import type` statements and `.webp` image imports (Node loads it directly for `scripts/content-approval.mjs`). All three entries live in that one file.
- Images: WebP only, at most 1600px wide, desktop files at most 200KB, phone files at most 120KB, served from the repository (the security policy blocks hotlinked images).
- Screenshots: logged out, no purchases, no logins, no personal or patient data. ClinisLab's app (`app.clinislab.com`) is never opened. Anything from inside it comes only from the owner, on demo data.
- Banned wording (enforced by `src/lib/claims.ts`): ClinisLab: `34 of 34`, `accredited`, `accreditation`, `ISO 15189`, `HIPAA`, `GDPR`, `certified`, `never sold`, `penetration test`, `restore drill`, `trusted by`, `testimonial`, a price amount (`GH₵` or `GHS` followed by digits), `demo video`, `sign in`. The Menorah: `Podbean`, `encrypt`, `secure`, `downloads`, `rating`, `App Store` (as button text). Miss Betty: `wholesale`, a product count (digits followed by `products`), `Shopify`, `WooCommerce`, `React`, `Cloudflare`. Match case-insensitively.
- Copy for Miss Betty, ClinisLab and The Menorah uses only the verified facts listed in the spec; The Menorah also includes messaging, a digital library and books (owner-confirmed). iOS appears only as the plain note "iOS version in preparation."
- Contact topic value `clinislab-demo`, label `ClinisLab demo`.
- New copy that is not the owner's words goes into `pages.ts`/`home.ts`/`projects.ts` and appears in `docs/content-approval.md`.

## Review Focus

1. Long project names, long feature lines and long link labels on a 320px screen: no sideways scrolling (Tasks 8, 9, 12).
2. An App Store button never appears without a real App Store address, anywhere in the site (Tasks 3, 8, 9).
3. The ClinisLab buttons never point at a contact topic that does not exist, and `?topic=clinislab-demo` preselects it (Tasks 3, 4, 9).
4. On every project address the menu marks exactly one item as current (Tasks 5, 9).
5. With zero projects the site is exactly as before: no Projects or ClinisLab menu link, no homepage product section, no project URLs in the sitemap (Tasks 5, 7, 9).

---

### Task 1: Image support in tests and scripts

**Files:** Modify `vitest.config.mts`, `package.json`, `.gitignore`. Create `scripts/register-assets.mjs`, `tests/fixtures/pixel.webp`, `tests/unit/images.test.ts`, `tests/e2e/projects-helper.ts`.

**Interfaces — Produces:**
- Vitest plugin: `import img from '…/x.webp'` yields `{ src: string; width: number; height: number }`.
- `scripts/register-assets.mjs`: when imported with `node --import ./scripts/register-assets.mjs`, `.webp` imports resolve to `{ src: '', width: 1, height: 1 }`.
- `projectSlugs(): string[]` in `tests/e2e/projects-helper.ts`: reads `src/content/projects.ts` as text and returns every `slug: '…'` value in order.
- npm scripts: `images` (`node scripts/optimise-images.mjs`), `images:check` (`node scripts/optimise-images.mjs --check`), `capture` (`node scripts/capture-screenshots.mjs`), `content:approval` (`node --import ./scripts/register-assets.mjs scripts/content-approval.mjs`).

- [ ] **Step 1:** Install `sharp` pinned; add `.captures/` to `.gitignore`.
- [ ] **Step 2:** Write failing `tests/unit/images.test.ts`:
  - `imports a webp as a static image` — imports `../fixtures/pixel.webp` (a 2×2 WebP generated by `sharp` once and committed); asserts `width === 2`, `height === 2`, `typeof src === 'string'`.
  - `keeps project images within the size limits` — walks `src/content/images/projects/**`; every file is `.webp` (or the folder `README.md`), width ≤ 1600, desktop files (width > 800) ≤ 204800 bytes, other files ≤ 122880 bytes. Passes with no files.
  - `imports every project image from projects.ts` — each image file path (relative, no extension) appears in `src/content/projects.ts`. Passes with no files.
  - `projectSlugs matches the real list` — `projectSlugs()` equals `projects.map(p => p.slug)`.
- [ ] **Step 3:** Run `npm test`. Expected: FAIL (image import unresolved).
- [ ] **Step 4:** Implement the Vitest `load` plugin using `sharp(id).metadata()`; create the Node hook with `module.registerHooks`; create `projectSlugs`.
- [ ] **Step 5:** Run `npm test`. Expected: PASS. Commit `chore: support image imports in tests and scripts`.

### Task 2: Types, categories and fixtures

**Files:** Modify `src/content/types.ts`, `tests/fixtures/projects.ts`, existing tests that build projects. Create `src/content/categories.ts`, `tests/unit/categories.test.ts`.

**Interfaces — Produces:**
- `CategoryId` (seven ids, spec order), `Category = { id: CategoryId; label: string }`, `categories: Category[]` and `categoryLabel(id): string`. Labels in order: `Web Applications`, `Mobile Applications`, `SaaS Products`, `Healthcare Technology`, `E-commerce Solutions`, `Business Management Systems`, `Other Digital Solutions`.
- `Shot` gains `caption?: string`. `ProjectLink` (union per spec). `ProductPage = { topic: Topic; groups: { id: string; title: string; summary: string; items: [string, ...string[]]; shot?: number }[]; steps: { name: string; detail: string }[]; pricing: { title: string; points: string[]; note: string }; records: { title: string; points: string[] } }`.
- `Project` per the spec data model (`categories`, `origin`, `problem`, `solution`, `contribution`, `features`, `links` typed, `platformNote?`, `technologies?`, `sector?`, `ld`, `flagship?`, `product?`). `Topic` is imported from `@/lib/contact/topics`.
- `fixtureProject(overrides)` returns a valid client-work project (`categories: ['web-applications']`, `ld: 'CreativeWork'`, one `visit` link); `fixtureProduct(overrides)` returns a flagship with a valid `product`.

- [ ] **Step 1:** Failing `categories.test.ts`: `labels every category in the approved order` (exact seven labels); `categoryLabel throws nothing for every id`.
- [ ] **Step 2:** Run. Expected: FAIL (module missing).
- [ ] **Step 3:** Implement types and `categories.ts` (`satisfies Record<CategoryId, string>` for exhaustiveness); update fixtures and every existing test/component that referenced `Project.sector` required or untyped links so `npm run typecheck` passes with the list still empty. `sector` becomes optional; `ProjectCard` shows the sector name only when present and shows the first category label otherwise.
- [ ] **Step 4:** Run `npm test && npm run typecheck`. Expected: PASS. Commit `feat: extend the project model`.

### Task 3: Validation and banned claims

**Files:** Modify `src/lib/validate-content.ts`, `tests/unit/content.test.tsx`. Create `src/lib/claims.ts`, `tests/unit/claims.test.ts`.

**Interfaces — Produces:**
- `bannedClaims: { slug?: string; pattern: RegExp; reason: string }[]` per Global Constraints (scoped by slug where project-specific; unscoped ones apply to every project).
- `validateContent` additionally returns messages (matching the phrases in the tests) for: unknown category; empty `categories`; link not `https`; `playstore` host not exactly `play.google.com`; `appstore` host not exactly `apps.apple.com` or empty href; empty `features` or a blank feature; more than one `flagship`; `product.topic` not in `topics`; `product.groups[].shot` out of range; banned claims (checked against every string in the project, including nested `product`).

- [ ] **Step 1:** Failing tests in `content.test.tsx` using `fixtureProject`/`fixtureProduct`: each rule above rejects its bad fixture with a message matching `/unknown category/`, `/https/`, `/play\.google\.com/`, `/apps\.apple\.com/`, `/features/`, `/one flagship/`, `/topic/`, `/screenshot/`, `/banned claim/`; `accepts a complete product`; and in `claims.test.ts` one `test.each` row per banned phrase asserting it is rejected for its project and that scoped patterns do not fire on other slugs (`wholesale` rejected for `miss-betty-imports`, accepted for another slug).
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement. Reuse the existing `strings()` walker.
- [ ] **Step 4:** Run `npm test`. Expected: PASS. Commit `feat: validate project content and banned claims`.

### Task 4: ClinisLab contact topic

**Files:** Modify `src/lib/contact/topics.ts`, `tests/unit/contact.test.ts`, `tests/e2e/contact.spec.ts`.

**Interfaces — Produces:** `Topic = ServiceSlug | 'clinislab-demo' | 'partnership' | 'other'`; `topicOptions` has `{ value: 'clinislab-demo', label: 'ClinisLab demo' }` after the six services.

- [ ] **Step 1:** Update the unit test `topics` to expect `[...services slugs, 'clinislab-demo', 'partnership', 'other']`; add `accepts the ClinisLab topic` (schema) and `names the ClinisLab demo in the mail subject`. In `contact.spec.ts` extend the topic test: `?topic=clinislab-demo` selects `clinislab-demo`.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement. Run `npm test && npx playwright test contact.spec`. Expected: PASS. Commit `feat: add the ClinisLab demo topic`.

### Task 5: Menu with ClinisLab and exact current-page state

**Files:** Modify `src/lib/nav.ts`, `src/components/layout/{nav-link,header,footer,mobile-menu}.tsx`, `tests/unit/nav.test.ts`, `tests/e2e/design.spec.ts`. Create `src/lib/projects.ts` (helpers used here: `flagshipOf`, `navFlagship`).

**Interfaces — Produces:**
- `NavItem = { label: string; href: string; excludes?: string[] }`.
- `navItems(projectCount: number, flagship?: { name: string; href: string }): NavItem[]` returns `Services, Industries, Projects, ClinisLab, About`; Projects only when `projectCount > 0` and carries `excludes: [flagship.href]`; the flagship item only when `projectCount > 0` and a flagship is given (label is the flagship name).
- `currentState(pathname: string, href: string, excludes?: string[]): 'page' | 'true' | undefined`.
- `flagshipOf(projects: Project[]): Project | undefined`; `navFlagship(projects)` returns `{ name, href: '/projects/<slug>' } | undefined`.

- [ ] **Step 1:** Failing tests: `navItems(0, flagship)` has no Projects and no flagship; `navItems(1)` is unchanged (`/services /industries /projects /about`); `navItems(3, flagship)` is `[/services, /industries, /projects, /projects/clinislab, /about]`; `currentState('/projects/clinislab', '/projects', ['/projects/clinislab'])` is `undefined`; `currentState('/projects/clinislab','/projects/clinislab')` is `'page'`; `currentState('/projects/miss-betty-imports','/projects', ['/projects/clinislab'])` is `'true'`; `currentState('/projects/clinislab-x','/projects',['/projects/clinislab'])` is `'true'`; `currentState('/projects','/projects')` is `'page'`; `currentState('/','/projects')` is `undefined`. `flagshipOf` returns the project flagged `flagship` or `undefined`.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement; header, footer and mobile menu pass `navFlagship(projects)`; `NavLink` takes `excludes` and calls `currentState`. In `design.spec.ts` add a test (skipped while no flagship exists, using `projectSlugs()`) that on `/projects/<flagship slug>` exactly one `[aria-current]` exists in the desktop nav and in the phone dialog.
- [ ] **Step 4:** Run `npm test && npx playwright test design.spec`. Expected: PASS. Commit `feat: add a ClinisLab menu link with exact current state`.

### Task 6: Project helpers

**Files:** Modify `src/lib/projects.ts`. Create `tests/unit/projects-lib.test.ts`.

**Interfaces — Produces:** `gridProjects(projects): Project[]` (all except the flagship, original order); `categoriesInUse(projects): Category[]` (only categories used by `gridProjects`, in the canonical order); `filterByCategory(projects, id: CategoryId | 'all'): Project[]`.

- [ ] **Step 1:** Failing tests: `gridProjects` drops the flagship and keeps order; `categoriesInUse` skips unused categories and follows the canonical order, not the data order; `filterByCategory(list,'all')` returns the list; filtering returns projects that include the category among several.
- [ ] **Step 2:** Run: FAIL. **Step 3:** Implement. **Step 4:** Run `npm test`: PASS. Commit `feat: add project list helpers`.

### Task 7: Sitemap and structured data

**Files:** Modify `src/lib/seo.ts`, `src/lib/jsonld.ts`, `src/app/sitemap.ts`, `tests/unit/seo.test.ts`, `tests/e2e/seo.spec.ts`.

**Interfaces — Produces:** `sitemapEntries(projectCount: number, base: string, projectSlugs: string[] = [])` adds `${base}/projects/${slug}` after `/projects`. `softwareApplicationLd(project, base)`, `mobileApplicationLd(project, base)`, `creativeWorkLd(project, base)`, `projectLd(project, base)` choosing by `project.ld`. SoftwareApplication: `applicationCategory: 'HealthApplication'`, `operatingSystem: 'Web'`, `url` of the live product link, `author` and `publisher` the Organization. MobileApplication: `operatingSystem: 'Android'`, `applicationCategory: 'LifestyleApplication'`, `downloadUrl` the Play link. CreativeWork: `creator` the Organization. No `offers`, no ratings.

- [ ] **Step 1:** Failing tests: `sitemapEntries(0, base)` still 12 URLs; `(1, base)` still 13; `(3, base, [a,b,c])` is 16 and includes `/projects/a`; each builder returns the right `@type`; the serialised JSON never contains `aggregateRating`, `offers` or `ratingValue`; every URL starts with `https://` or the base. In `seo.spec.ts` replace the assertion that the sitemap lacks `/projects` with one derived from `projectSlugs().length`.
- [ ] **Step 2:** Run: FAIL. **Step 3:** Implement; `sitemap.ts` passes slugs. **Step 4:** Run `npm test`: PASS. Commit `feat: list projects in the sitemap and describe them for search`.

### Task 8: Components

**Files:** Create `src/components/ui/{screenshot,external-link}.tsx`, `src/components/sections/{project-actions,project-detail,product-detail,project-browser,lead-project,more-panel,product-feature}.tsx`. Modify `project-card.tsx`, `project-list.tsx`, `featured-projects.tsx`, `cta-band.tsx`, `src/content/pages.ts`, `src/content/home.ts`. Tests `tests/unit/{project-actions,project-detail,project-browser,product-detail}.test.tsx` and updates to `featured.test.tsx`, `projects.test.tsx`.

**Interfaces — Produces:**
- `Screenshot({ shot, preload?, sizes? })` (the existing card screenshot logic, shared).
- `ExternalLink({ href, children })`: `<a target="_blank" rel="noopener noreferrer">` plus visually hidden `(opens in a new tab)`.
- `ProjectActions({ project, primary?: 'visit' | 'playstore' | 'demo' })`: renders one button per link by `kind`; Play Store label "Download on Google Play"; an `appstore` button only when such a link exists; `platformNote` as plain text; only the first action is the orange primary button.
- `ProjectCard({ project, priority?, detailed?, heading? , variant?: 'row' | 'tile' })`: tile shows a 16:10 fill screenshot (`object-cover object-top`), category chips, summary, a "View project" link (`/projects/<slug>`, visually hidden project name) and the primary external action.
- `ProjectBrowser({ projects })` (client): chips `All` plus `categoriesInUse`, `<button aria-pressed>` in `role="group"` labelled "Filter by category", a polite live region "Showing N of M"; chips render only after hydration (`useSyncExternalStore` as in `contact-form.tsx`) and only when `categoriesInUse(...).length >= 2`.
- `LeadProject({ project })`: the flagship card with "Our product" label, category chips, `Request a demo` (primary, `/contact?topic=<product.topic>`), `View <name>` and external visit link.
- `MorePanel()`: dashed panel, copy from `pages.projects.more`, link `/contact`; rendered by `ProjectList` only when `gridProjects.length < 6`.
- `ProjectDetail({ project })`: headings in order — h1 name; h2 `The problem`; h2 `What we built`; h2 `Key features`; h2 `Screens`; optional h2 `Built with` (only if `technologies`); `CtaBand`. Details list shows categories and related service links.
- `ProductDetail({ project })`: h1 name; h2 `What a lab can do` (one h3 per `product.groups`); h2 `See it`; h2 `Getting started`; h2 `Pricing`; h2 `Your lab's records`; closing `CtaBand`. Buttons: Request a demo (primary), Contact sales (secondary) both `/contact?topic=<topic>`, text link `Explore <name>`. The page text never contains a sign-in link.
- `ProductFeature({ project })`: homepage navy section with h2 id `clinislab-title` using `home.product.heading`; two sentences, four highlights, Request a demo and See ClinisLab.
- `CtaBand({ href?, label?, secondary? })` gains an optional label and an optional second link.
- `FeaturedProjects` excludes the flagship; renders nothing if none left.
- Copy objects: `pages.projects` gains flat `more`, `moreAction`, `filterLabel`, `viewProject`, `flagshipBadge`, `clientBadge`; `pages.project` (flat) holds the section headings above; `pages.product` (flat) holds ClinisLab section headings and button labels; `home.product` (`heading`, `lead`, `highlights: string[]`, `primary`, `secondary`). Nested objects are not allowed (the approval script prints `Object.values`).

- [ ] **Step 1:** Failing tests (`renderToStaticMarkup`, fixtures):
  - `ProjectActions`: with only a `visit` link the markup has no `App Store`; with a `playstore` link it contains `href="https://play.google.com/store/apps/details?id=fixture"` and the text `Download on Google Play`; with an `appstore` link the button appears; `platformNote` renders as plain text; external links carry `rel="noopener noreferrer"`.
  - `ProjectCard` tile: contains a category chip, the `View project` link and one `<article`; a 60-character unbroken name carries `break-words`.
  - `ProjectBrowser`: initial render lists every project and no chip buttons; `filterByCategory` behaviour is covered in Task 6.
  - `ProjectDetail`: exactly one `<h1`; the `<h2` texts equal the expected list for a project without `technologies` and gain `Built with` when `technologies` is set; the markup lacks `App Store`.
  - `ProductDetail`: one `<h1`; expected `<h2` list in order; contains `/contact?topic=clinislab-demo` at least twice; no `sign in` (case-insensitive); no digit sequence following `GH` in the pricing section.
  - `FeaturedProjects`: the flagship is excluded; empty when only the flagship exists. Update `projects.test.tsx`: lead card only when a flagship exists; `MorePanel` shows below six grid projects and not at six.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement. Keep the existing `alternate` class behaviour for detailed project rows only on `ProjectDetail` screens galleries if needed.
- [ ] **Step 4:** Run `npm test && npm run typecheck && npm run lint`. Expected: PASS. Commit `feat: add project components`.

### Task 9: Routes and page wiring

**Files:** Create `src/app/projects/[slug]/page.tsx`. Modify `src/app/projects/page.tsx`, `src/app/page.tsx`, `src/app/services/[slug]/page.tsx`, `tests/e2e/{pages,home,seo,design,contact}.spec.ts`, `tests/e2e/projects.spec.ts` (new).

**Interfaces — Produces:** `/projects/[slug]` with `dynamicParams = false`, `generateStaticParams` from `projects`, `generateMetadata` using `buildMetadata({ title: \`${name}: ${first category label}\`, description: summary, path })`; renders `ProductDetail` when `project.product` exists else `ProjectDetail`, plus `projectLd` and `breadcrumbLd` JSON-LD. `/projects` renders `LeadProject` (if flagship), the heading `More of our work`, `ProjectBrowser`, `MorePanel` and `CtaBand`; with no projects it renders exactly what it renders now. Homepage inserts `ProductFeature` after `WhyUs` and before `FeaturedProjects` only when a flagship exists. Service pages render a row `Built with this service` listing projects whose `services` include the slug.

- [ ] **Step 1:** Failing e2e `projects.spec.ts` (each test calls `test.skip(projectSlugs().length === 0, 'no projects yet')` so the suite stays green until Stage B; add one non-skipped test that `/projects/does-not-exist` gives the 404 page): for every slug — 200, one `h1`, axe zero violations, no horizontal scroll at 320px and no clipped text (same evaluate as `home.spec.ts`), JSON-LD parses and `@type` set matches the project's `ld`, no `App Store` text, no banned claim from `claims.ts` appears in `main` text; ClinisLab page has `a[href="/contact?topic=clinislab-demo"]` at least twice; clicking Request a demo preselects the topic; the Play Store link on The Menorah has `href` exactly the approved Play URL. Update `home.spec.ts` heading order to include the ClinisLab heading when a flagship exists and keep `sectors-title`/`why-title` padding assertions (the navy section sits after `WhyUs`). Update `pages.spec.ts` routes to include `/projects/<slug>` for each slug.
- [ ] **Step 2:** Run `npx playwright test projects.spec`. Expected: 404 test FAILS (route missing), others skip.
- [ ] **Step 3:** Implement; confirm `next build` accepts an empty `generateStaticParams`.
- [ ] **Step 4:** Run `npm test && npm run typecheck && npm run lint && npx playwright test`. Expected: PASS. Commit `feat: add project pages and wire them into the site`.

### Task 10: Docs and generators

**Files:** Modify `README.md`, `src/content/images/projects/README.md`, `scripts/content-approval.mjs`. Create `docs/claims-checklist.md`, `scripts/capture-screenshots.mjs`, `scripts/optimise-images.mjs`. Test `tests/unit/approval.test.ts`.

**Interfaces — Produces:**
- `docs/claims-checklist.md`: the banned-claims list in plain words with the reason for each and who must confirm.
- `scripts/capture-screenshots.mjs <slug>`: reads a target list from `scripts/capture-targets.json` (URL, viewport, output name), uses Playwright Chromium with a fresh context, `reducedMotion: 'reduce'`, desktop 1440×900 and phone 390×844 (DSF 2), only `goto` and `waitForLoadState('networkidle')`, no clicks, no cookies or storage kept, output under `.captures/<slug>/`. Targets: Miss Betty (`/`, `/shop`, one product page: desktop; `/` and `/shop` phone), ClinisLab (`https://clinislab.com/` marketing home desktop and phone only), never `app.clinislab.com`.
- `scripts/optimise-images.mjs [--check]`: converts `.captures/**` and downloaded files to WebP into `src/content/images/projects/<slug>/` (width 1600 desktop, 750 phone, `withoutEnlargement`, quality 82); `--check` exits non-zero if any image in `src/content/images/projects/` breaks the limits.
- `content-approval.mjs` lists every project's name, summary, description, problem, solution, contribution, features, and the `home.product` and new `pages.*` strings. Run through `npm run content:approval`.

- [ ] **Step 1:** Failing `approval.test.ts`: run the generator against a temporary copy of the content with one fixture project (or call an exported `sections()` function) and assert the output contains the project's name and each feature; assert existing ticks survive.
- [ ] **Step 2:** Run: FAIL. **Step 3:** Implement. **Step 4:** Run `npm test`: PASS. Commit `docs: add claims checklist, image scripts and approval coverage`.

### Task 11 (Stage B): Capture, download and optimise real images

- [ ] **Step 1:** Run `npm run capture -- miss-betty-imports` and `npm run capture -- clinislab`. Open each image and confirm: no personal data, no supplier brand marks, no cookie banners hiding content, no cart or login contents.
- [ ] **Step 2:** Download ClinisLab's four public screens (`https://clinislab.com/screens/{catalog,ranges,prices,setup}.webp`) and The Menorah's phone and landscape images from the Play listing (request the largest rendition, `=w1600`; never upscale). Reject any image showing real people's names, photos or messages, and any with a Podbean mark.
- [ ] **Step 3:** Run `npm run images`, then `npm run images:check`. Expected: exit 0. View every final image. Write hand-made alt text per image.
- [ ] **Step 4:** Run `npm test` (`images.test.ts`). Expected: PASS. Commit `content: add real project screenshots`.

### Task 12 (Stage B): Write the three entries and finish

**Files:** Modify `src/content/projects.ts`, `src/content/home.ts`, `src/content/pages.ts`, `src/content/services.ts` if a related-service row needs it, `lighthouserc.cjs`, `tests/e2e/*` (remove the Stage A skips by deriving expectations from `projectSlugs()`).

**Entry facts (use only these):**
- `miss-betty-imports` — categories `['ecommerce-solutions']`, `origin: 'client-work'`, `ld: 'CreativeWork'`, `services: ['small-business']`, link `visit` `https://missbettyimport.com`. Features: browse in-stock goods by category; prices in Ghana cedis; pre-order goods from China; pay with Mobile Money or card; delivery across Ghana; shopping cart; accounts with login and sign-up; WhatsApp chat button; contact page; terms and privacy pages. Problem/solution framing needs the owner's confirmation (see spec); wording must not say wholesale.
- `clinislab` — `flagship: true`, `categories: ['healthcare-technology','saas-products']`, `origin: 'own-product'`, `ld: 'SoftwareApplication'`, `services: ['healthtech','data-analytics']`, `sector: 'healthcare'`, links `visit` `https://clinislab.com` (label `Explore ClinisLab`). `product.topic: 'clinislab-demo'`, seven groups: Set-up and catalogue; Patients and billing; Specimens and results; Reports and delivery; Quality and safety; Operations; Insight and integration. Group items are exactly the verified features in the spec; `pricing.points`: one monthly fee per lab; no setup fee; 30-day free trial that starts when the lab activates; priced in cedis; `pricing.note`: amounts are given on request. `records.points`: each lab's records are kept separate at database level using PostgreSQL row-level security; HTTPS; individual accounts and roles; two-factor sign-in; tamper-evident audit log. `steps`: Ask for a demo; Set up your lab with the guided setup; Activate and start the free trial. `technologies: ['PostgreSQL']`.
- `the-menorah` — `categories: ['mobile-applications']`, `origin: 'client-work'`, `ld: 'MobileApplication'`, `services: ['custom-software']`, links `playstore` label `Download on Google Play` href `https://play.google.com/store/apps/details?id=com.snr_roko.the_menorah`, `platformNote: 'iOS version in preparation.'`. Features: featured teachings and devotionals; sermons and recorded live sessions; live podcasts where members follow the conversation, send messages and images, reply, react and request to speak; testimonies; discipleship learning paths; giving to support the ministry; ministry contact details and social links; guest mode; messaging; a digital library and books.

- [ ] **Step 1:** Add the three entries, `home.product`, and the page copy. Run `npm run content:approval`; the owner reviews the new lines.
- [ ] **Step 2:** Remove the Stage A skips; run `npm test && npm run typecheck && npm run lint && npx playwright test`. Expected: PASS.
- [ ] **Step 3:** Add `/projects` and `/projects/clinislab` to `lighthouserc.cjs`; run `npm run lhci`. Expected: budgets pass.
- [ ] **Step 4:** One-off external link check (not in CI): request each `href` in `projects.ts` and confirm a 2xx or 3xx response (Play Store page may need a browser; confirm via headless page title). Report any failure.
- [ ] **Step 5:** Run the Impeccable detector on the changed pages at 390×844 and 1440×900 and fix findings; review screenshots at 360, 768 and 1440 (menu crowding at 768 included).
- [ ] **Step 6:** Commit `feat: add Miss Betty Imports, ClinisLab and The Menorah`.
