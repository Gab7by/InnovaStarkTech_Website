# Add a project

A project is one entry in `src/content/projects.ts` plus its images. Everything else (the Projects
page, filters, detail page, menu, sitemap, search data) follows from it.

1. **Images.** Put real screenshots in `.captures/<slug>/` (or run `npm run capture -- <slug>` for a
   public website), look at each one, then run `npm run images`. It writes web-ready WebP files here
   in `src/content/images/projects/<slug>/`: desktop screens at most 1600px wide and 200KB, phone
   screens at most 750px wide and 120KB. Never include real personal or patient data.
2. **The entry.** In `src/content/projects.ts` import the images and add one object:

```ts
import dashboard from './images/projects/my-product/dashboard.webp'

{
  slug: 'my-product',
  name: 'My Product',
  categories: ['web-applications'],        // one or more; see src/content/categories.ts
  origin: 'client-work',                   // or 'own-product'
  summary: 'One sentence on what it does.',
  description: 'Two or three sentences: who uses it and what it does.',
  problem: 'The problem it solves.',
  solution: 'What we built.',
  contribution: 'What InnovaStark did.',
  features: ['Each feature, as a short phrase'],
  screenshots: [{ src: dashboard, alt: 'What the screen shows', device: 'desktop', caption: 'Optional' }],
  links: [{ kind: 'visit', label: 'Visit My Product', href: 'https://example.org' }],
  services: ['custom-software'],
  ld: 'CreativeWork',                      // or 'SoftwareApplication' / 'MobileApplication'
  // optional: sector, technologies (only verified ones), platformNote, featured, flagship, year, product
}
```

   Links have a kind: `visit`, `demo`, `playstore` (must be on play.google.com) or `appstore`
   (must be on apps.apple.com). An App Store button appears only when such a link exists.
3. **Check it.** Run `npm test`. It rejects an unknown category, an insecure or misplaced store
   link, empty features, filler text, a second flagship, and wording banned in
   `docs/claims-checklist.md`. Run `npm run images:check` for image size.
4. **Approve the wording.** Run `npm run content:approval` and have the company tick the new lines.

The project flagged `flagship: true` gets the menu link, the homepage section and the lead card. It must
have a `product` page (a test enforces this). Its homepage words, page headings and closing invitation
are part of that `product` object (`teaser`, `capabilitiesHeading`, `closing`), so a different flagship
never shows another product's wording. Only launched products
you have permission to show belong here.
