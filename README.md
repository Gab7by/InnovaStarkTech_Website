# InnovaStark Technologies website

Next.js site with statically generated pages. The only server code sends the contact form.

## Run it

Requires Node 24.

```bash
npm install
npm run dev          # http://localhost:3000
```

To try the contact form without sending email, copy `.env.example` to `.env.local`, fill the three
mail settings with any text and set `CONTACT_TRANSPORT=fake`.

## Check it

| Command | What it does |
|---|---|
| `npm run typecheck` | TypeScript |
| `npm run lint` | ESLint |
| `npm test` | Unit tests |
| `npm run test:e2e` | Browser tests and accessibility checks (first run: `npx playwright install chromium webkit`) |
| `npm run lhci` | Speed, accessibility and search budgets |

## Change the content

All wording lives in `src/content/`.

| To change | Edit |
|---|---|
| Services, sectors, mission, values | `services.ts`, `sectors.ts`, `about.ts` |
| Page titles and messages | `pages.ts`, `home.ts` |
| Email, phone, WhatsApp, address, social links, legal details | `site.ts` |
| Products | `projects.ts` (see `src/content/images/projects/README.md`) |
| Logo | Replace `public/brand/logo-colour.svg`, then run `node scripts/build-logo.mjs` |

Leave an unknown detail out. Preview builds mark it "Pending"; the live site omits it.

Drafted wording is listed in `docs/content-approval.md`. After editing, regenerate the list with
`node scripts/content-approval.mjs`; ticks survive for unchanged lines.

## Settings

Set these in Vercel (and in `.env.local` locally). None is exposed to the browser.

| Name | Purpose |
|---|---|
| `SITE_URL` | Public address, for example `https://your-domain` |
| `RESEND_API_KEY` | Resend account key |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend |

## Go live

1. **Email:** verify your domain in Resend by adding the SPF and DKIM DNS records it shows, and add a
   DMARC record.
2. **Vercel:** import the repository, add the settings above, and make sure "Automatically expose
   System Environment Variables" is on. Check that your plan allows commercial use.
3. **Rate limit (required):** in the project's Firewall, add a custom rule with the condition
   "@vercel/firewall", rate limit ID `contact-form`, fixed window, 5 requests per 600 seconds per IP,
   action "Rate limit". Without this rule the form is not limited; the server log says so.
4. **Test on the preview deployment:** send an enquiry and reply to it; send six and confirm the
   sixth is refused; run `curl -I <preview address>` and check the security headers.
5. **Check:** every line in `docs/content-approval.md` is ticked, including the legal review of the
   privacy page.

A production build stops, naming what is missing, until the four settings, a public email, the logo,
the legal company name and the data retention period exist.

## Notes

- The content security policy allows inline scripts, which static Next.js pages need. Tighten it
  before adding analytics, embeds or visitor-supplied content.
- Enquiries are not stored. If sending fails, the visitor is told and shown other ways to reach you.
- `design-md/` holds third-party design references and is not part of the site.
