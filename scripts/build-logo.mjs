// Writes public/brand/logo-reversed.svg from the client's colour logo, for navy backgrounds:
// the empty canvas is trimmed and the navy and black parts become the page's light ink.
// Shapes are never touched. Run again whenever the client file changes.
import { readFileSync, writeFileSync } from 'node:fs'

const source = new URL('../public/brand/logo-colour.svg', import.meta.url)
const target = new URL('../public/brand/logo-reversed.svg', import.meta.url)

const reversed = readFileSync(source, 'utf8')
  .replace('viewBox="0 0 1095 1095" width="1095" height="1095"', 'viewBox="14 255 1081 497" width="1081" height="497"')
  .replace(/#070155|#010101/gi, '#F4F4FA')

writeFileSync(target, reversed)
console.log('wrote public/brand/logo-reversed.svg')
