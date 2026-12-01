# InnovaStark Technologies website: design and build plan

## Context

InnovaStark Technologies (Ghana) needs a premium corporate website that tells visitors who the company is, which problems it solves, which sectors it serves, what it builds, why to trust it and how to work with it. It should look like an established international technology company with a clear Ghanaian and African identity.

The repository holds only `design-md/` (brand reference files, one commit) and an untracked `.playwright-mcp/` folder left by the research browser.

**Goal:** visitors understand the company and send an enquiry.
**Not wanted:** generic template look, clutter, heavy animation, excess gradients, invented clients, metrics or testimonials.

## Your decisions

| Topic | Choice |
|---|---|
| Design direction | **Night Orbit**: mostly deep navy, orange light along an arc, centred hero with Africa |
| Projects page | Real launched products, details supplied by you |
| Contact form | Email through Resend |
| Logo | You supply the SVG or AI file; it is used unchanged |

**Approaches considered:** Split Horizon (light, logo arc as signature; my recommendation, most readable), Night Orbit (chosen: dramatic and technical; main risk is resembling other dark tech sites), Field Report (photo-led; needs strong photography).

## Research findings (measured on live sites at 1440px)

| Site | Observation | What we take |
|---|---|---|
| Linear | Near-black, 64px headline at medium weight, tight tracking, product UI as hero, blurred fixed header | Dark discipline, hairlines, one accent |
| Vercel | 64px regular headline, very tight tracking, small radius | Restraint and type confidence |
| Stripe | Light-weight type, one accent, dark and light bands | Section rhythm, accent only for action |
| Microsoft AI | Dark hero bands, 48px section headings | Clear band structure |
| Google (about) | Calm 60px headline, short pages | Plain language |
| OpenAI | Small headings, content first | Do not oversize everything |
| Paystack Ghana | Heavy rounded headlines, customer proof | Warmth; show real work |

Sources: linear.app, vercel.com, stripe.com, microsoft.com/en-us/ai, about.google, openai.com, paystack.com/gh.

## Visual system

**Colours** (contrast on the page background `#05041A`)

| Token | Hex | Contrast |
|---|---|---|
| canvas | `#05041A` | |
| surface-1 (cards) | `#0C0A29` | |
| surface-2 (fields, hover) | `#141238` | |
| ink | `#F4F4FA` | 18.45 |
| ink-muted | `#BDBCD8` | 10.93 |
| ink-subtle | `#9493B8` | 6.86 |
| orange (logo) | `#FA8D0C` | 8.55 |
| orange-hover | `#FFA436` | 10.22 |
| error / success | `#FF9B9B` / `#5FD6A0` | 10.03 / 11.18 |
| line (decorative) / line-strong (inputs) | `#26244C` / `#6E6CA3` | 1.39 / 4.18 |

- Logo navy `#060056` is used for the consultation band and the Africa fill.
- Orange appears only on primary buttons (with dark text), the arc, focus rings and link hover. White text on orange is not allowed.

**Type:** Unbounded (H1 and H2 only, weight 500 to 600) with Source Sans 3 (everything else, 17px body). Both cover Ghanaian-language letters (ɛ, ɔ, ŋ, ɖ, ƒ, ɣ, ʋ) and ₵. Unbounded is wide, so you approve the hero; fallback is Onest.

**Shape and motion:** 1200px grid, pill buttons, 16px cards, 8px fields. Motion is CSS only: one orbit draw on load that stops within 5 seconds, gentle scroll reveals, smooth scrolling. All of it is off for visitors who prefer reduced motion.

**Signature visual:** one inline SVG showing a simplified Africa outline (public-domain Natural Earth data), a point on Ghana and a tilted orbit in front and behind, matched to the logo arc once the SVG arrives. The orbit gradient is the only gradient on the site. No flag colours or kente patterns.

**Imagery:** product screenshots, plus original line illustrations for the four sectors in the same orbit style. No stock "team" photos.

## Sitemap

```
/                      Home
/about                 Story, philosophy, mission, vision, values, approach
/services              Overview
/services/[slug]       Six pages: custom-software, data-analytics, healthtech,
                       agritech, edtech, small-business
/industries            Healthcare, Education, Agriculture, Small businesses (anchors)
/projects              Product cards
/contact               Form, email, phone, WhatsApp, socials, partnerships
/privacy               Added: the form collects personal data (Ghana Act 843)
404, sitemap.xml, robots.txt
```

Industries describes sector problems. Services describes what gets built. They link to each other without repeating copy.

## Homepage

| # | Section | Desktop | Mobile |
|---|---|---|---|
| 1 | Header: Services, Industries, Projects, About, "Book a consultation" | Sticky, blur after scroll | Menu in a native dialog, 44px targets |
| 2 | Hero: **"We don't just build software. We solve real problems."** Subline on secure, scalable web and mobile software for the four sectors. "Book a consultation" and "Explore our services" | Centred text above orbit and Africa | Stacked buttons, smaller orbit |
| 3 | "Software that starts with the problem." Short introduction | Two columns | Stacked |
| 4 | "What we build": six services | 3 x 2 cards | One column, two from 640px |
| 5 | "Four sectors Ghana depends on" | Sticky heading, four rows | Tappable rows |
| 6 | "How we work for you": problem first, secure by design, built to scale, rooted in Ghana | Four columns | List |
| 7 | "Products we've launched" | Alternating screenshot and text | Image then text |
| 8 | "Where we're headed": mission and vision verbatim | Two columns | Stacked |
| 9 | "Have a problem worth solving?" on a navy band with the arc | Centred | Full-width button |
| 10 | Footer: pages, services, contact, socials, privacy | Four columns | Stacked |

All copy you did not write (headings, service text, values, approach) needs your approval before launch.

## Technology

- Next.js 16.4.6 (App Router, all pages static), React 19.3.1, TypeScript **6.0.3** (version 7 is not supported by the lint tooling), Tailwind CSS 4.3.5.
- zod 4.6.7, resend 6.41.0, `@vercel/firewall` 1.2.6, `server-only`. No animation library, database or CMS.
- ESLint 10.16.0 with `@next/eslint-plugin-next`, `typescript-eslint` and the React hooks plugin. If that fails at setup, fall back to ESLint 9 with `eslint-config-next`.
- Vitest, Playwright, axe, Lighthouse CI. npm with exact versions, Node 24. Hosting on Vercel.

## Structure and content

```
src/app/          routes, layout, globals.css, sitemap.ts, robots.ts, opengraph-image.tsx
src/app/contact/  page.tsx, actions.ts
src/components/   layout, ui, orbit, sections, forms
src/content/      site.ts, services.ts, sectors.ts, about.ts, projects.ts, images/projects/<slug>/
src/lib/          env.ts, seo.ts, jsonld.ts, contact/{schema,send,rate-limit}.ts
tests/            unit, e2e
public/brand/     your logo files
```

**Adding a project:** put images in its folder and add one typed object to `projects.ts` (slug, name, summary, description, sector, services, screenshots with alt text, https links, featured). The grid, homepage, navigation and sitemap update from it. Tests reject duplicate slugs, empty alt text and placeholder text.

## Contact form and security

- Fields: name, email, optional phone and organisation, topic, message, privacy acknowledgement, hidden spam trap.
- Server Action, works without JavaScript: spam trap, validation, rate limit (Vercel firewall rule `contact-form`, 5 per 10 minutes per IP), send through Resend with the visitor as reply-to. Check Resend's returned error; on failure keep the input and show direct contact options.
- The rate limit does nothing if the dashboard rule is missing, so log that case and test blocking on the deployed site.
- Secrets are server-only environment variables. No auto-reply, no storage, no personal data in logs.
- Security headers: Content Security Policy, HSTS, no framing, nosniff, referrer and permissions policies. The policy allows inline scripts because Next.js static pages need them; acceptable with no user content or third-party scripts.

## SEO and performance

Unique titles, descriptions and canonical links; sitemap and robots; preview builds not indexed; Organization, Service and breadcrumb structured data using real values only; social share image. Optimised images. Lighthouse mobile targets: performance 95+, accessibility 100, best practices 95+, SEO 100, LCP 2.0s or less, CLS 0.05 or less.

## Build tasks

Work happens on a new branch `feat/website` with a local commit after each task. Nothing is pushed or deployed without asking you first.

| # | Task | Check |
|---|---|---|
| 0 | Save this design to `docs/superpowers/specs/`, then expand the tasks with `superpowers:writing-plans` | Documents committed |
| 1 | Add `.gitignore`; delete `.playwright-mcp/` | Clean `git status` |
| 2 | Scaffold project; keep `design-md/` out of build, lint and styles | Type check, lint and build pass |
| 3 | Tokens, fonts, buttons, cards | Contrast tests; Ghanaian letters and ₵ render |
| 4 | Header, footer, hero orbit | Screenshots at 360, 768, 1440; reduced motion; **your sign-off** |
| 5 | Content types, data and validators | Tests fail on bad data |
| 6 | Homepage | No overflow at 320px; zero axe violations |
| 7 | About, Services, Industries, sector illustrations | All pages build; unknown slug gives 404 |
| 8 | Projects | Tested with 0, 1 and many projects |
| 9 | Contact pipeline | Tests for invalid, spam, limited and send-failure cases; keyboard and no-JavaScript submit |
| 10 | Privacy page | Your and legal approval |
| 11 | SEO | Metadata, sitemap and structured data tests |
| 12 | Security headers and launch gate | Headers present; production build fails if required inputs are missing |
| 13 | CI workflow | Passes (runs once you allow a push) |
| 14 | Preview deployment, firewall rule, email DNS | Real email arrives; sixth submit blocked |
| 15 | Launch checks | Keyboard, screen reader, 200% zoom, real phone, no placeholder text |

**Design tooling:** `frontend-design` while building, then Impeccable `critique`, `audit` and `polish`. **Note:** Impeccable downloads and runs a native program from its GitHub releases on first use. It is checksum-verified but I have not audited it. The taste skill is not used, to avoid two competing rule sets.

## What I need from you

Missing values are never replaced with fake ones. Preview builds show a "Pending" label; production omits optional items.

| Input | If missing |
|---|---|
| Logo SVG or AI, ideally with a light version for dark backgrounds | Company name in plain text; blocks launch |
| Launched products: names, descriptions, screenshots, links, permission to publish | Section and menu link hidden; strongly recommended before launch |
| Domain, public email, inbox for enquiries, Resend account and DNS access | Preview only; blocks launch |
| Phone, WhatsApp, social links, address, founding story, team | Omitted |
| Legal company name, data retention period, Data Protection Commission registration | Name and retention block launch |
| Vercel account and plan | Preview only |

## Risks

1. The logo's navy parts disappear on a navy page. Without a light version, we place it on a light plate or you have one made.
2. Africa plus orbit can look like a stock globe graphic, so the hero is prototyped and approved early.
3. Few projects make the site feel thin.
4. Vercel's free plan is for non-commercial use (confirm current terms); expect the Pro plan.
5. Resend's free tier has sending limits, and failed messages are not stored.
6. Data protection registration is your legal duty. The privacy page draft is not legal advice.

## End-to-end verification

1. `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build`.
2. `npm run test:e2e` in Chromium, WebKit and mobile viewports, including axe.
3. Lighthouse CI against the budgets above.
4. Browser review at 360, 768 and 1440 with reduced motion on and off, followed by Impeccable audit.
5. On the preview deployment: send a real enquiry, trigger the rate limit and inspect response headers.
