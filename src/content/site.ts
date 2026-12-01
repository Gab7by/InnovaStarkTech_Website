import type { Site } from './types'

// Leave a value out until it is real. Preview builds mark gaps as "Pending"; production omits them.
export const site: Site = {
  name: 'InnovaStark Technologies',
  socials: [],
  // The client's artwork, with only the empty canvas trimmed. It sits on a light plate
  // because its navy and black parts disappear on the navy pages.
  logo: { src: '/brand/logo-colour-trimmed.svg', width: 1081, height: 497, plate: true },
}
