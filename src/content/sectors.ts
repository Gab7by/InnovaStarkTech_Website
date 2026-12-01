import type { Sector } from './types'

// Drafted copy: needs the company's approval.
export const sectors: Sector[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    challenge:
      'Care slows down when records are on paper, results travel by hand and patients cannot tell how long they will wait.',
    solutions: ['Patient and appointment management', 'Laboratory workflow and result tracking', 'Reporting for facility managers'],
    services: ['healthtech', 'custom-software', 'data-analytics'],
  },
  {
    id: 'education',
    name: 'Education',
    challenge:
      'Schools lose teaching time to paperwork, and learners and parents often wait too long for materials and results.',
    solutions: ['School management for admissions, fees and results', 'Online learning and shared course materials', 'Progress updates for parents and guardians'],
    services: ['edtech', 'custom-software', 'data-analytics'],
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    challenge:
      'Farmers and the organisations that support them often make decisions with little reliable, timely information.',
    solutions: ['Farm and field record keeping', 'Advisory and market information on mobile phones', 'Data views for cooperatives, buyers and programmes'],
    services: ['agritech', 'data-analytics', 'custom-software'],
  },
  {
    id: 'small-business',
    name: 'Small businesses',
    challenge: 'Owners juggle sales, stock and customers by hand, which leaves little time to grow.',
    solutions: ['Sales, inventory and invoicing tools', 'Websites and online ordering', 'Customer follow-up and messaging'],
    services: ['small-business', 'custom-software', 'data-analytics'],
  },
]
