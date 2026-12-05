// Launched products only. Every image is a real screenshot (see src/content/images/projects/README.md),
// and the wording follows docs/claims-checklist.md. Drafted wording needs the company's approval.
import catalog from './images/projects/clinislab/catalog.webp'
import prices from './images/projects/clinislab/prices.webp'
import ranges from './images/projects/clinislab/ranges.webp'
import setup from './images/projects/clinislab/setup.webp'
import shopPhone from './images/projects/miss-betty-imports/shop-mobile.webp'
import shop from './images/projects/miss-betty-imports/shop.webp'
import giving from './images/projects/the-menorah/giving.webp'
import library from './images/projects/the-menorah/library.webp'
import overview from './images/projects/the-menorah/overview.webp'
import player from './images/projects/the-menorah/player.webp'
import type { Project } from './types'

const desk = (src: Project['screenshots'][number]['src'], alt: string, caption?: string) => ({
  src,
  alt,
  device: 'desktop' as const,
  caption,
})
const mob = (src: Project['screenshots'][number]['src'], alt: string, caption?: string) => ({
  src,
  alt,
  device: 'mobile' as const,
  caption,
})

export const projects: Project[] = [
  {
    slug: 'clinislab',
    name: 'ClinisLab',
    categories: ['healthcare-technology', 'saas-products'],
    origin: 'own-product',
    flagship: true,
    summary: 'Laboratory management software for diagnostic labs in Ghana, with one monthly fee per lab and a 30-day free trial.',
    description:
      'ClinisLab is a laboratory management system built by InnovaStark Technologies. It takes a lab from set-up through patient registration, billing, specimens, results and reports, so records are kept in one place and can be checked.',
    problem:
      'Paper registers and results copied by hand are hard to search, prices can differ from desk to desk, and a printed report is easy to alter.',
    solution:
      'One system for the whole lab: a guided set-up, price lists for each type of client, barcoded specimens, two-step result validation and PDF reports with a QR code that anyone can check.',
    contribution: 'ClinisLab is designed, built and hosted by InnovaStark Technologies.',
    features: [
      'Guided set-up and a starter test catalogue',
      'Patient registration and billing',
      'Barcoded specimens and result validation',
      'PDF reports with a QR code',
      'Internal quality control',
      'Reports and analytics',
    ],
    sector: 'healthcare',
    services: ['healthtech', 'data-analytics'],
    ld: 'SoftwareApplication',
    screenshots: [
      desk(catalog, 'The ClinisLab Tests and prices page, listing tests with their section, sample, turnaround and price', 'Tests and prices'),
      desk(ranges, 'Editing the reference ranges of a test in ClinisLab', 'Reference ranges'),
      desk(prices, 'The walk-in price list in ClinisLab, an editable grid of test prices', 'Walk-in price list'),
      desk(setup, 'The ClinisLab getting-started checklist, with the steps for setting up a lab', 'Guided set-up'),
    ],
    links: [{ kind: 'visit', label: 'Explore ClinisLab', href: 'https://clinislab.com' }],
    product: {
      topic: 'clinislab-demo',
      teaser: {
        heading: 'Run your lab on records you can trust.',
        lead: 'ClinisLab is our laboratory management software for diagnostic labs in Ghana, in three plans with a 30-day free trial and prices in cedis.',
        highlights: [
          'Set up a lab with a guided checklist',
          'Register patients and bill walk-in, corporate and insurer clients',
          'Track barcoded specimens from collection to result',
          'Issue PDF reports that can be checked with a QR code',
        ],
        primary: 'Request a demo',
        secondary: 'See what it does',
      },
      capabilitiesHeading: 'What a lab can do',
      closing: {
        heading: 'See it working in your lab',
        body: 'Book a demo and we will show you the system, or ask us anything about it.',
      },
      groups: [
        {
          id: 'setup',
          title: 'Set-up and catalogue',
          summary: 'Get a lab running quickly and keep its tests and prices in one place.',
          items: [
            'Guided set-up that takes a lab from its profile to activation',
            'A starter catalogue of common tests',
            'Reference ranges with versioning and critical limits',
            'Panels and price lists for walk-in, corporate, referrer, NHIS and insurer clients',
            'Import tests and prices from a spreadsheet',
          ],
          shot: 0,
        },
        {
          id: 'patients',
          title: 'Patients and billing',
          summary: 'Register patients and bill every kind of client correctly.',
          items: [
            'Patient registration with duplicate warnings, Ghana Card and NHIS fields, and consent capture',
            'Orders, invoices and receipts',
            'Payment by cash, mobile money, card or part payment',
            '80 mm and A4 receipts and barcode labels',
            'Referrers and client accounts with credit limits',
            'Expenses, and profit and loss',
          ],
          shot: 2,
        },
        {
          id: 'results',
          title: 'Specimens and results',
          summary: 'Follow every specimen from collection to a validated result.',
          items: [
            'Barcoded specimens with chain of custody',
            'Worklists and result entry with flags',
            'Calculated results such as eGFR and LDL',
            'Microbiology culture and sensitivity with an antibiogram',
            'Two-step result validation',
            'Send-outs to reference labs and home collection',
          ],
          shot: 1,
        },
        {
          id: 'reports',
          title: 'Reports and delivery',
          summary: 'Give patients and doctors reports they can trust.',
          items: [
            'PDF reports with a QR code that anyone can check',
            'Delivery by email, or a WhatsApp or SMS link protected by a PIN',
            'A doctor portal for referring doctors',
          ],
        },
        {
          id: 'quality',
          title: 'Quality',
          summary: 'Keep the lab working to its own standards.',
          items: [
            'Internal quality control with Westgard rules',
            'Training and competency records',
            'Complaints, audits, reviews and risks (Lab Standard and Lab Professional plans)',
          ],
        },
        {
          id: 'operations',
          title: 'Operations',
          summary: 'Run the day-to-day of the lab.',
          items: ['Reagent stock', 'Equipment and maintenance'],
        },
        {
          id: 'insight',
          title: 'Insight and integration',
          summary: 'See how the lab is doing and connect it to other systems.',
          items: [
            'Reports and analytics with CSV export',
            'Analyser connections using ASTM or HL7: two are included on Lab Professional, and on other plans each analyser is an add-on',
            'An API and webhooks (Lab Professional plan)',
          ],
        },
      ],
      steps: [
        { name: 'Ask for a demo', detail: 'Tell us about your lab and we will show you the system on a call.' },
        { name: 'Set up your lab', detail: 'The guided set-up takes you from the lab profile to activation.' },
        { name: 'Activate and start your free trial', detail: 'The 30-day free trial starts when you activate.' },
      ],
      pricing: {
        title: 'Pricing',
        points: [
          'Three plans: Lab Starter, Lab Standard and Lab Professional',
          'One monthly fee per lab, or a yearly option',
          'No setup fee',
          'A 30-day free trial that starts when you activate',
          'Priced in cedis',
          'Some features depend on the plan',
        ],
        note: 'Current plans and prices are on clinislab.com. Ask us which plan suits your lab when you request a demo.',
        link: { label: 'See plans and prices on clinislab.com', href: 'https://clinislab.com/pricing/' },
      },
      records: {
        title: "Your lab's records",
        points: [
          "Each lab's records are kept separate from every other lab at database level, using PostgreSQL row-level security",
          'All traffic uses HTTPS',
          'Individual accounts and roles, with two-factor sign-in',
          'A tamper-evident audit log',
        ],
      },
    },
  },
  {
    slug: 'the-menorah',
    name: 'The Menorah',
    categories: ['mobile-applications'],
    origin: 'client-work',
    summary: 'An Android app that keeps members of Eagles Mountain International connected to the ministry through the week.',
    description:
      'The Menorah is the ministry app of Eagles Mountain International in Ghana. Members read featured teachings, listen to sermons and recorded live sessions, join live podcasts as they happen, share testimonies, follow discipleship learning paths and give to support the ministry.',
    problem:
      'A church that meets weekly needs a way to stay in touch with its members between services and to share teachings, sermons and live sessions in one place.',
    solution:
      "One app where members can read, listen, take part in live audio sessions and give, with the ministry's contact details and social links close at hand.",
    contribution: 'InnovaStark Technologies designed and developed the app, which is published on Google Play.',
    features: [
      'Featured teachings and devotionals',
      'Sermons and recorded live sessions',
      'Live podcasts: follow the conversation, send messages and images, reply and react',
      'Request to join a live session as a speaker, when available',
      'Testimonies',
      'Discipleship learning paths',
      'Giving to support the ministry',
      'Messaging',
      'A digital library and books',
      'Ministry contact details and social links',
      'Guest mode',
    ],
    services: ['custom-software'],
    ld: 'MobileApplication',
    screenshots: [
      desk(overview, 'Three screens of The Menorah app: the sermon library, the audio player and the giving page'),
      mob(player, 'The Menorah audio player playing a recorded sermon, with speed controls', 'Listen to sermons'),
      mob(library, 'The Menorah library listing recorded sermons, with a search box', 'The library'),
      mob(giving, 'The Menorah giving page, listing ways to support the ministry', 'Giving'),
    ],
    links: [
      {
        kind: 'playstore',
        label: 'Download on Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.snr_roko.the_menorah',
      },
    ],
    platformNote: 'iOS version in preparation.',
  },
  {
    slug: 'miss-betty-imports',
    name: 'Miss Betty Imports',
    categories: ['ecommerce-solutions'],
    origin: 'client-work',
    summary: 'An online shop for a Ghanaian importer, with pre-orders from China and payment by Mobile Money or card.',
    description:
      'Miss Betty Imports sells quality imported goods in Ghana. We built the online shop where customers browse the catalogue by category, buy goods that are in stock or pre-order them from China, and pay with Mobile Money or card, with delivery across Ghana.',
    problem:
      'An importer needs customers to see what is in stock and to order goods that are still in China, without handling every request by message.',
    solution:
      'A shop that shows the catalogue by category in cedis, marks goods that are pre-orders, keeps a cart for each visitor, takes payment by Mobile Money or card and offers delivery across Ghana.',
    contribution: 'InnovaStark Technologies designed and built the site.',
    features: [
      'Browse goods by category',
      'Prices shown in Ghana cedis',
      'Pre-order goods from China',
      'Pay with Mobile Money or card',
      'Delivery across Ghana',
      'Shopping cart',
      'Accounts with log in and sign up',
      'WhatsApp chat button',
      'Contact page, terms and privacy pages',
    ],
    sector: 'small-business',
    services: ['small-business'],
    ld: 'CreativeWork',
    screenshots: [
      desk(shop, 'The Miss Betty Imports shop showing vanity sets and a wallpaper with prices in cedis and Add to cart and Buy now buttons', 'Browse the shop'),
      mob(shopPhone, 'The shop on a phone, showing vanity sets and wallpaper with Add and Buy now buttons', 'On a phone'),
    ],
    links: [{ kind: 'visit', label: 'Visit Miss Betty Imports', href: 'https://missbettyimport.com' }],
  },
]
