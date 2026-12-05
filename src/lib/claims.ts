/**
 * Wording that must never appear on a project's pages, because it cannot be shown to be true or
 * was explicitly ruled out by the owner. Listed in plain words in docs/claims-checklist.md.
 * A rule with a `slug` applies only to that project; the others apply to every project.
 */
export type BannedClaim = { slug?: string; pattern: RegExp; reason: string }

export const bannedClaims: BannedClaim[] = [
  // ClinisLab: its own pages disagree, or mark these as planned or unproven.
  { slug: 'clinislab', pattern: /34 of 34/i, reason: 'its own pages contradict this count' },
  { slug: 'clinislab', pattern: /\baccredit/i, reason: 'no accreditation is documented' },
  { slug: 'clinislab', pattern: /ISO\s?15189/i, reason: 'no certification is documented' },
  { slug: 'clinislab', pattern: /\bHIPAA\b/i, reason: 'no compliance is documented' },
  { slug: 'clinislab', pattern: /\bGDPR\b/i, reason: 'no compliance is documented' },
  { slug: 'clinislab', pattern: /\bcertified\b/i, reason: 'no certification is documented' },
  { slug: 'clinislab', pattern: /never sold/i, reason: 'a promise that needs the signed agreement' },
  { slug: 'clinislab', pattern: /penetration test/i, reason: 'marked as planned on its security page' },
  { slug: 'clinislab', pattern: /restore drill/i, reason: 'marked as planned on its security page' },
  { slug: 'clinislab', pattern: /trusted by/i, reason: 'no customer figures or logos are shown' },
  { slug: 'clinislab', pattern: /testimonial/i, reason: 'no testimonials exist' },
  { slug: 'clinislab', pattern: /(GH₵|GHS|₵)\s?\d/i, reason: 'amounts change: link to clinislab.com/pricing instead of copying them' },
  { slug: 'clinislab', pattern: /demo video/i, reason: 'the video has not been recorded' },
  { slug: 'clinislab', pattern: /sign in\b/i, reason: 'visitors are sent to request a demo, not to sign in' },

  // The Menorah.
  { slug: 'the-menorah', pattern: /podbean/i, reason: "another company's trademark" },
  { slug: 'the-menorah', pattern: /encrypt/i, reason: "the app's data-safety section says data is not encrypted" },
  { slug: 'the-menorah', pattern: /\bsecure/i, reason: 'no security claim can be supported' },
  { slug: 'the-menorah', pattern: /\bdownloads\b/i, reason: 'counts change and are not ours to quote' },
  { slug: 'the-menorah', pattern: /\brating/i, reason: 'ratings change and are not ours to quote' },
  { slug: 'the-menorah', pattern: /app store/i, reason: 'no iOS version is published yet' },

  // Miss Betty Imports.
  { slug: 'miss-betty-imports', pattern: /\bwholesale\b/i, reason: 'the site shows retail pricing' },
  { slug: 'miss-betty-imports', pattern: /\d[\d,]*\s+products/i, reason: 'the product count changes' },
  { slug: 'miss-betty-imports', pattern: /\b(shopify|woocommerce|react|cloudflare)\b/i, reason: 'the technology is not confirmed' },
]

/** The reasons for every banned claim found in `texts`, for the project with this slug. */
export function claimsIn(slug: string, texts: string[]): string[] {
  return bannedClaims
    .filter((claim) => !claim.slug || claim.slug === slug)
    .filter((claim) => texts.some((text) => claim.pattern.test(text)))
    .map((claim) => `${claim.pattern}: ${claim.reason}`)
}

/**
 * Features that ClinisLab includes only on some plans. Naming one without its plan would read as
 * "included in the monthly fee", so the wording must carry the plan (or add-on) with it.
 */
const planGated: { slug: string; mention: RegExp; qualified: RegExp; reason: string }[] = [
  {
    slug: 'clinislab',
    mention: /(?<![A-Za-z])API(?![A-Za-z])|webhook/i,
    qualified: /(?<![A-Za-z])plan/i,
    reason: 'the API and webhooks are on the Lab Professional plan only: name the plan',
  },
  {
    slug: 'clinislab',
    mention: /analy[sz]er/i,
    qualified: /(?<![A-Za-z])plan|add-on|Lab Professional/i,
    reason: 'analyser connections depend on the plan (two on Lab Professional, add-ons elsewhere): name the plan',
  },
  {
    slug: 'clinislab',
    // The feature is "Complaints, audits, reviews and risks"; the tamper-evident audit log is a different feature.
    mention: /complaints/i,
    qualified: /(?<![A-Za-z])plan/i,
    reason: 'complaints, audits and risks are on the Lab Standard and Lab Professional plans: name the plans',
  },
]

/** One message per feature mentioned without the plan it depends on. */
export function unqualifiedPlanFeatures(slug: string, texts: string[]): string[] {
  return planGated
    .filter((rule) => rule.slug === slug)
    .flatMap((rule) => texts.filter((text) => rule.mention.test(text) && !rule.qualified.test(text)).map(() => rule.reason))
}
