import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { defineConfig, type Plugin } from 'vitest/config'

/** Imports of image files give what `next/image` expects: a source plus the real width and height. */
const staticImages: Plugin = {
  name: 'static-images',
  enforce: 'pre',
  async load(id) {
    const path = id.split('?')[0]
    if (!/\.(webp|png|jpe?g|avif)$/.test(path)) return null
    const { width, height } = await sharp(path).metadata()
    return `export default ${JSON.stringify({ src: path, width, height })}`
  },
}

export default defineConfig({
  plugins: [staticImages],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      'server-only': fileURLToPath(new URL('./tests/stubs/server-only.ts', import.meta.url)),
    },
  },
  oxc: { jsx: { runtime: 'automatic' } },
  test: { environment: 'node', include: ['tests/unit/**/*.test.{ts,tsx}'] },
})
