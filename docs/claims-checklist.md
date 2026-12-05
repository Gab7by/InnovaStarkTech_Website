# Claims checklist

What the project pages may and may not say. A test (`src/lib/claims.ts`) rejects the banned wording,
so it cannot slip in by accident. If something here becomes true and provable, change the rule in
`src/lib/claims.ts` and this file together, and note who confirmed it.

## ClinisLab (commercial product)

Say only what the product does today. Before launch, the owner confirms every feature listed on the
ClinisLab page is live now, not planned.

Do not write:
- "34 of 34 features available": clinislab.com's own pages disagree on this.
- Anything its security page marks "Planned": the independent penetration test, restore drills,
  self-service data export, the published list of data processors.
- Accreditation or compliance claims (ISO 15189, HIPAA, GDPR, "certified", "accredited").
- "Never sold" or similar privacy promises. These need the signed data processing agreement.
- Customer counts, "trusted by", or testimonials. None exist.
- Any price amount. clinislab.com publishes its plans and prices and they change, so link to
  https://clinislab.com/pricing/ instead of copying them.
- A feature that only some plans include, without its plan. clinislab.com's feature list says: the API
  and webhooks are on Lab Professional; analyser connections are two on Lab Professional and add-ons
  on other plans; complaints, audits, reviews and risks are on Lab Standard and Lab Professional. A
  test (`unqualifiedPlanFeatures` in `src/lib/claims.ts`) rejects these without a plan named. Recheck
  the pricing and features pages before each release, because plans change.
- A demo video. It has not been recorded.
- A "Sign in" link. Visitors are sent to request a demo.

## The Menorah

Use what the public Google Play listing says, plus the digital library and books the owner confirmed.

Do not write:
- The name Podbean, or any comparison to another company's product.
- Anything about security or encryption. The app's own data-safety section says data is not encrypted.
- Download counts, ratings or reviews. They change and are not ours to quote.
- An App Store button or link. Show only the plain note "iOS version in preparation." until the
  iOS app is published, then add its address in `src/content/projects.ts`.

## Miss Betty Imports

Do not write:
- "Wholesale". The site shows retail prices (some goods are sold in packs).
- A product count. It changes.
- Sales or traffic figures, or a technology stack.

## Screenshots

- Public, logged-out pages only. Never a cart with items, an account, or an admin screen.
- ClinisLab's application is never captured by us. Screens from inside it come from the owner, on
  demo data only: no real patient names, Ghana Card or NHIS numbers, phone numbers, emails, or QR
  codes that open real reports.
- The Menorah: no real people's names, photos or chat messages. The discipleship screen was left out
  because its avatar is a person's photo.
- Miss Betty: crop above rows of goods that show other companies' brands. The seasonal lights and
  chat mascot on the shop may still show; recapture with `npm run capture -- miss-betty-imports`.
- Look at every image before it is added. Write the description (alt text) by hand.
