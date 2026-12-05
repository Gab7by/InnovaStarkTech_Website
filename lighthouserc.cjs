// Run through `npm run lhci`, which builds with indexing allowed so the SEO audit sees live rules.
const origin = 'http://localhost:3300'

module.exports = {
  ci: {
    collect: {
      startServerCommand: 'npm run start -- -p 3300',
      startServerReadyPattern: 'Ready in',
      url: [`${origin}/`, `${origin}/services`, `${origin}/contact`, `${origin}/projects`, `${origin}/projects/clinislab`],
      numberOfRuns: 3,
    },
    assert: {
      // Lighthouse's default profile is a mid-range phone on a slow connection.
      assertions: {
        'categories:performance': ['error', { minScore: 0.95 }],
        'categories:accessibility': ['error', { minScore: 1 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 1 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2000 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.05 }],
        'total-blocking-time': ['error', { maxNumericValue: 150 }],
      },
    },
    upload: { target: 'filesystem', outputDir: '.lighthouseci/reports' },
  },
}
