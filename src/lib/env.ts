/** True only on a Vercel production deployment, where unfinished details must not show. */
export function isProduction(env: Record<string, string | undefined> = process.env): boolean {
  return env.VERCEL_ENV === 'production'
}
