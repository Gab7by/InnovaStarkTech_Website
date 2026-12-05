// Builds the site as search engines would see it, then runs the Lighthouse budgets.
import { spawnSync } from 'node:child_process'

const env = { ...process.env, SEO_ALLOW_INDEXING: '1', SITE_URL: 'http://localhost:3300' }

for (const command of ['npm run build', 'npx lhci autorun']) {
  const { status } = spawnSync(command, { env, stdio: 'inherit', shell: true })
  if (status !== 0) process.exit(status ?? 1)
}
