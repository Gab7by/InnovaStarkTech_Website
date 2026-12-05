import { checkRateLimit } from '@vercel/firewall'

/** The id of the rate-limit rule that must exist in the Vercel Firewall dashboard. */
const RULE = 'contact-form'

export async function checkContactLimit(
  headers: Headers,
  {
    check = checkRateLimit,
    onVercel = process.env.VERCEL === '1',
  }: { check?: typeof checkRateLimit; onVercel?: boolean } = {},
): Promise<'allowed' | 'limited'> {
  if (!onVercel) return 'allowed'

  try {
    const { rateLimited, error } = await check(RULE, { headers, timeout: 1000 })
    if (error === 'not-found') {
      console.error(`contact: firewall rule "${RULE}" is missing, so enquiries are not rate limited`)
    }
    return rateLimited || error === 'blocked' ? 'limited' : 'allowed'
  } catch {
    // Losing a real enquiry is worse than letting one extra message through.
    console.error('contact: the rate limit check failed; the enquiry was allowed')
    return 'allowed'
  }
}
