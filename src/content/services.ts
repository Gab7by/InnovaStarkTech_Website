import type { Service } from './types'

// `title` and `summary` are the company's own words. The rest was drafted and needs approval.
export const services: Service[] = [
  {
    slug: 'custom-software',
    title: 'Custom Software Development',
    summary:
      'Building tailored web applications, mobile applications, business management systems, and other digital solutions.',
    intro:
      'Software shaped around the way your organisation works, from web and mobile apps to the systems that run daily operations.',
    problems: [
      'Work held together by paper, spreadsheets and chat messages',
      'Off-the-shelf tools that force you to change how you operate',
      'Information stuck in systems that do not talk to each other',
    ],
    benefits: [
      'Screens and steps that match how your team already works',
      'One place to see what is happening',
      'A system that can grow as your needs change',
    ],
    sectors: ['healthcare', 'education', 'agriculture', 'small-business'],
  },
  {
    slug: 'data-analytics',
    title: 'Data Analytics & Business Intelligence',
    summary: 'Helping organisations transform raw data into meaningful insights for better decision-making.',
    intro: 'We organise the data you already collect and turn it into reports and dashboards people can act on.',
    problems: [
      'Reports that take days to assemble by hand',
      'Different figures for the same question',
      'Decisions made on instinct because the facts are hard to reach',
    ],
    benefits: [
      'Dashboards that answer your regular questions at a glance',
      'One agreed source for key figures',
      'Earlier warning when something starts to slip',
    ],
    sectors: ['healthcare', 'education', 'agriculture', 'small-business'],
  },
  {
    slug: 'healthtech',
    title: 'HealthTech Solutions',
    summary:
      'Developing digital healthcare solutions that improve healthcare delivery, laboratory operations, patient management, and access to healthcare services.',
    intro:
      'Digital tools for clinics, laboratories and health organisations, designed around patient care and the sensitivity of health information.',
    problems: [
      'Patient records that are hard to find or easy to lose',
      'Slow handling of laboratory samples and results',
      'Long waits and unclear queues for patients',
    ],
    benefits: [
      'Records available to the right staff when they need them',
      'Samples and results you can trace from request to report',
      'Simpler ways for patients to book and follow up',
    ],
    sectors: ['healthcare'],
  },
  {
    slug: 'agritech',
    title: 'AgriTech Solutions',
    summary:
      'Leveraging technology and data to improve agricultural productivity, efficiency, and access to information.',
    intro: 'Software that helps farmers and the organisations around them plan, record and share information.',
    problems: [
      'Farm activity and harvests that go unrecorded',
      'Advice and market information arriving too late',
      'Little visibility across a group of farmers or out-growers',
    ],
    benefits: [
      'Clear records of fields, inputs and yields',
      'Information that reaches people on their phones',
      'A shared picture for cooperatives and buyers',
    ],
    sectors: ['agriculture'],
  },
  {
    slug: 'edtech',
    title: 'EdTech Solutions',
    summary:
      'Creating digital learning platforms, educational management systems, and tools that improve teaching and learning.',
    intro:
      'Learning platforms and school management systems that reduce paperwork and give teachers and learners better tools.',
    problems: [
      'Admissions, fees and results managed by hand',
      'Learning materials that are hard to share outside class',
      'Parents learning about progress too late',
    ],
    benefits: [
      'One system for student records, fees and results',
      'Lessons and materials learners can reach on their devices',
      'Clearer, earlier updates for parents',
    ],
    sectors: ['education'],
  },
  {
    slug: 'small-business',
    title: 'Digital Solutions for Small Businesses',
    summary:
      'Helping small businesses streamline operations, improve customer engagement, establish an online presence, and grow through technology.',
    intro: 'Practical tools that help a small business run smoothly, look credible online and keep customers coming back.',
    problems: [
      'Sales and stock tracked in notebooks',
      'Customers who cannot find you online',
      'Follow-ups and orders that slip through',
    ],
    benefits: [
      'A clear view of sales, stock and money owed',
      'A website or online presence you are proud to share',
      'Simple ways to take orders and stay in touch',
    ],
    sectors: ['small-business'],
  },
]
