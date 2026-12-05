# Add a project

1. Create a folder here named after the project, for example `my-product/`.
2. Put its screenshots in that folder. PNG, JPG or WebP; about 1600px wide for desktop screens
   and 750px wide for phone screens. Remove any real personal data from them first.
3. In `src/content/projects.ts`, import the images and add one object:

```ts
import dashboard from './images/projects/my-product/dashboard.png'
import type { Project } from './types'

export const projects: Project[] = [
  {
    slug: 'my-product',
    name: 'My Product',
    summary: 'One sentence on the problem it solves.',
    description: 'A few sentences on who uses it and what it does.',
    sector: 'healthcare', // healthcare, education, agriculture or small-business
    services: ['healthtech'],
    screenshots: [{ src: dashboard, alt: 'What the screenshot shows', device: 'desktop' }],
    links: [{ label: 'Visit My Product', href: 'https://your-product-address' }],
    featured: true, // optional: shows it on the homepage
    year: 2026, // optional
  },
]
```

4. Run `npm test`. It rejects duplicate names, missing alt text, insecure links and filler text.

The Projects menu link, the homepage section and the sitemap appear once the list has an entry.
Only list products that are launched and that you have permission to show.
