// Lets plain Node load content files that import images:
//   node --import ./scripts/register-assets.mjs scripts/content-approval.mjs
// Each image import becomes an empty placeholder, which is all the text scripts need.
import { registerHooks } from 'node:module'

registerHooks({
  load(url, context, nextLoad) {
    if (/\.(webp|png|jpe?g|avif)$/.test(url)) {
      return {
        format: 'module',
        source: 'export default { src: "", width: 1, height: 1 }',
        shortCircuit: true,
      }
    }
    return nextLoad(url, context)
  },
})
