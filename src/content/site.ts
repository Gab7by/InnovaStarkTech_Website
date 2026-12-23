import type { Site } from './types'

// Leave a value out until it is real. Preview builds mark gaps as "Pending"; production omits them.
export const site: Site = {
  name: 'InnovaStark Technologies',
  email: 'innovastarkafrica@gmail.com',
  controller: {
    legalName: 'InnovaStark Technologies',
    retention: 'We keep enquiries for one year, then delete them.',
  },
  socials: [],
  // The client approved this light version for the navy pages. See scripts/build-logo.mjs.
  logo: { src: '/brand/logo-reversed.svg', width: 1081, height: 497 },
}
