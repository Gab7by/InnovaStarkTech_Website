import type { NextConfig } from 'next'

const config: NextConfig = {
  poweredByHeader: false,
  // Stops `next dev` writing AGENTS.md into the repository.
  agentRules: false,
}

export default config
