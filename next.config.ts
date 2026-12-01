import type { NextConfig } from 'next'

const config: NextConfig = {
  poweredByHeader: false,
  experimental: { serverActions: { bodySizeLimit: '64kb' } },
  // Stops `next dev` writing AGENTS.md into the repository.
  agentRules: false,
}

export default config
