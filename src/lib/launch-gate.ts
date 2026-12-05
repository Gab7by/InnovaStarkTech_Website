// Imported by next.config.ts, so only relative imports belong here.
import type { Site } from '../content/types'

/** The details without which the live site must not be published. */
export function missingLaunchInputs(site: Site, env: Record<string, string | undefined>): string[] {
  const required: Record<string, unknown> = {
    SITE_URL: env.SITE_URL,
    RESEND_API_KEY: env.RESEND_API_KEY,
    CONTACT_TO_EMAIL: env.CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL: env.CONTACT_FROM_EMAIL,
    'site.email': site.email,
    'site.logo': site.logo,
    'site.controller.legalName': site.controller?.legalName,
    'site.controller.retention': site.controller?.retention,
  }

  return Object.keys(required).filter((name) => !required[name])
}
