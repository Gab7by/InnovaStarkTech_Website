import type { NextConfig } from 'next'
import { site } from './src/content/site'
import { missingLaunchInputs } from './src/lib/launch-gate'
import { securityHeaders } from './src/lib/security-headers'

if (process.env.VERCEL_ENV === 'production') {
  const missing = missingLaunchInputs(site, process.env)
  if (missing.length > 0) {
    throw new Error(`Not ready to go live. Supply: ${missing.join(', ')}. See README.md.`)
  }
}

const config: NextConfig = {
  poweredByHeader: false,
  experimental: { serverActions: { bodySizeLimit: '64kb' } },
  // Stops `next dev` writing AGENTS.md into the repository.
  agentRules: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders({
          dev: process.env.NODE_ENV === 'development',
          vercel: process.env.VERCEL === '1',
        }),
      },
    ]
  },
}

export default config
