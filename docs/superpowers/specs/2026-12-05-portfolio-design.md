# Projects and portfolio: plan

## Context

The website is live on `main` (pull request #1 is merged) but its Projects page is empty. The owner wants three real projects shown, with the commercial product ClinisLab given special prominence to win paying laboratories. This plan adds project detail pages, a richer ClinisLab product page, a homepage ClinisLab section, a menu link and a structure that takes new projects with one data entry.

## Decisions already made

| Topic | Choice |
|---|---|
| ClinisLab "Request a Demo", "Get Started", "Contact Sales" | Open this site's contact form with a new topic "ClinisLab demo", so leads arrive in your enquiry inbox. "Explore ClinisLab" links to clinislab.com. |
| Client permission | Miss Betty Imports and Eagles Mountain International both agreed to be shown by name, with screenshots. |
| ClinisLab prominence | Menu link, homepage section, lead card on Projects, link from the HealthTech service page. |
| The Menorah features | The Google Play listing plus the digital library and books you confirmed. |

## What I found

- **Miss Betty Imports:** an online shop with in-stock goods in 15 categories, pre-orders from China, prices in cedis, Mobile Money or card payment, delivery across Ghana, a cart, login and sign-up, a WhatsApp chat button, contact, terms and privacy pages. Its pages read as retail with some bulk packs, so I will call the client an importer and not claim wholesale.
- **ClinisLab:** a large, accurate feature list on its own site (setup, reference ranges, price lists, patient registration, billing, barcoded specimens, results, microbiology, validation, QR-verifiable reports, quality control, roles and two-factor sign-in, audit log, stock, analytics, branches, analyser connections). One monthly fee per lab, no setup fee, 30-day free trial, priced in cedis, amounts not published. Four real interface screenshots are public. It has no self-service sign-up and no demo video yet.
- **The Menorah:** 4.9 stars, 500+ downloads, developer shown as "The EMI". Listed features: teachings, devotionals, sermons, live podcasts (follow, message, react, request to speak), testimonies, discipleship paths, giving. The listing does not mention a library or books, and its data-safety section says data is not encrypted.

## Claims I will not repeat

Written into `docs/claims-checklist.md` and enforced by a test that rejects the wording.
- **ClinisLab:** "34 of 34 features" (its own pages contradict each other), anything its security page marks "Planned" (penetration test, restore drills, self-service export, sub-processor list), accreditation or compliance claims, "never sold" promises, customer counts, testimonials, price amounts, a demo video, a Sign in link.
- **The Menorah:** the Podbean name, security or encryption claims, download counts, ratings, an App Store button.
- **Miss Betty:** wholesale, product counts, sales figures, a technology stack.

## Design

Same Night Orbit look. Orange stays on primary buttons only.

**`/projects`:** ClinisLab hero card first (screenshot, "Our product" label, Request a demo primary, View ClinisLab, Explore ClinisLab). Below it "More of our work": category filter chips shown only when two or more categories exist, then cards, then an honest panel "More on the way" with a contact link. It names no invented projects. Without JavaScript every card shows and there are no dead buttons.

**`/projects/[slug]` (Miss Betty, The Menorah):** name and summary, category chips, action buttons, hero screenshot, "The problem", "What we built", "Key features", "Screens" (captioned, phone shots capped at 260px), "Built with" only if verified, details list, closing call to action. The Play Store button links to the real listing; an App Store button appears only when a URL exists, with the plain note "iOS version in preparation".

**`/projects/clinislab`:** hero with three buttons, overview, seven capability groups, four captioned screens, three-step "Getting started", "Pricing" (monthly fee, no setup fee, 30-day trial, amounts on request), "Your lab's records" (per-lab separation using PostgreSQL row-level security, HTTPS, roles, two-factor, audit log), closing band with Request a demo and Contact sales.

**Homepage:** a navy ClinisLab section after "How we work for you", before featured projects.

**Menu:** "ClinisLab" joins the main and phone menus. The menu marks exactly one current item on `/projects/clinislab`.

**Scales:** each project is one typed entry with one or more of seven categories (Web Applications, Mobile Applications, SaaS Products, Healthcare Technology, E-commerce Solutions, Business Management Systems, Other Digital Solutions). One project is flagged as flagship. Filter chips and counts appear only for categories in use, so the page never looks half empty.

## Data model

```ts
type CategoryId = 'web-applications' | 'mobile-applications' | 'saas-products' | 'healthcare-technology'
  | 'ecommerce-solutions' | 'business-management-systems' | 'other-digital-solutions'
type ProjectLink =
  | { kind: 'visit' | 'demo'; label: string; href: `https://${string}` }
  | { kind: 'playstore'; label: string; href: `https://play.google.com/${string}` }
  | { kind: 'appstore'; label: string; href: `https://apps.apple.com/${string}` }
type Project = {
  slug; name; categories: [CategoryId, ...CategoryId[]]; origin: 'client-work' | 'own-product'
  summary; description; problem; solution; contribution; features: [string, ...string[]]
  screenshots: [Shot, ...Shot[]]; links: [ProjectLink, ...ProjectLink[]]
  platformNote?; technologies?; sector?; services; ld: 'SoftwareApplication' | 'MobileApplication' | 'CreativeWork'
  featured?; flagship?; year?; product?: ProductPage  // product holds ClinisLab's groups, steps, pricing, records
}
```

`sector` becomes optional (The Menorah fits none of the four sectors). The contact topics gain `clinislab-demo`.

## Tasks

Work on a new branch `feat/portfolio` from `main`, with a local commit per task. Nothing is pushed without your say-so. Tests first for every behaviour.

**Stage A: code, with the project list still empty and the site unchanged**

1. Branch, `sharp` as a pinned dev dependency, and a test loader so Vitest, Playwright and the approval script can import `.webp` files. Check: importing a fixture image yields source, width and height.
2. New types, `categories.ts`, test fixture. Check: every category has a label.
3. `validateContent` rules: unknown category, non-https link, Play link not on play.google.com, App Store button without a URL, empty features, more than one flagship, unknown product topic, banned claims. Check: each rule rejects a bad fixture.
4. Contact topic `clinislab-demo`. Check: schema accepts it, the mail subject says "ClinisLab demo", `?topic=clinislab-demo` preselects it, unknown topics still give "Something else".
5. Menu: `navItems(count, flagship)`, a pure `currentState`. Check: `/projects/clinislab` marks only ClinisLab; `/projects/miss-betty-imports` marks Projects.
6. Helpers `flagshipOf`, `gridProjects`, `categoriesInUse`, `filterByCategory`.
7. Sitemap lists each project page; JSON-LD for ClinisLab (SoftwareApplication), The Menorah (MobileApplication, Android) and Miss Betty (CreativeWork). No ratings, offers or invented numbers.
8. Components: `ProjectActions`, card variants, `ProjectBrowser`, `MorePanel`, `ProjectDetail`, `ProductDetail`, `ProductFeature`, external link component. Check: no "App Store" text without a URL; one h1 per page; expected heading order; names wrap.
9. Routes: `projects/[slug]`, `/projects`, homepage section, HealthTech service row. Update the browser tests that assumed an empty Projects page.
10. Docs: `README.md`, project image README, `docs/claims-checklist.md`, the content approval generator.

**Stage B: content and screenshots**

11. Capture real screenshots with Playwright, logged out, no purchases, no logins, no personal or patient data. ClinisLab's four public screens come from clinislab.com; anything inside its app comes only from you, on demo data. The Menorah images come from the Play listing and are checked by eye for real people's names, photos and messages. Optimise to WebP (about 1600px wide, desktop at most 200KB, phone at most 120KB). Check: an image test enforces the limits.
12. Write the three entries from the verified facts above, add the pages to Lighthouse, run all checks. Check external links with a one-off script (not in CI).

## Verification

`npm test`, `npm run typecheck`, `npm run lint`, `npm run test:e2e` (axe zero violations and no sideways scrolling at 320px on every project page, menu marks one item, sitemap and structured data correct), `npm run lhci` (performance 95 or more, LCP 2 seconds or less). Then the Impeccable detector and a visual review at 360, 768 and 1440 widths, and a one-off check that every external link answers.

## What I need from you

1. Written confirmation that each ClinisLab feature I list is live today (not planned).
2. Any ClinisLab screens from inside the app, on demo data only, if you want more than the four public ones.
3. Confirmation of one framing sentence for Miss Betty ("shows what is in stock and takes pre-orders for goods from China") and for The Menorah (the ministry's app for teachings, live podcasts and giving).
4. Confirmation that the library and books are in the published Android app.
5. Whether to say "15 categories" for Miss Betty or just "categories" (the number changes).
6. Technologies used, only if you can verify them (PostgreSQL is the only one I can confirm, for ClinisLab). Left out otherwise.

## Risks

- ClinisLab's own pages contradict each other; only features confirmed live are listed.
- The Play landscape images are small (526 wide) and will look soft if stretched, so they are shown at their real size.
- Product photos on Miss Betty may show supplier brands; I check before using them.
- The desktop menu gains a fifth item and may crowd at 768px; I test and tighten spacing.
- Lighthouse may drop on `/projects` with real images; images are sized and only the first is preloaded.
