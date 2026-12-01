// Writes src/app/icon.svg: the continent and orbit from the hero, simplified for a browser tab.
import { writeFileSync } from 'node:fs'
import { AFRICA_PATH, AFRICA_VIEWBOX } from '../src/components/orbit/africa-path.ts'

const scale = 50 / AFRICA_VIEWBOX.height
const x = (64 - AFRICA_VIEWBOX.width * scale) / 2

writeFileSync(
  new URL('../src/app/icon.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#060056"/>
  <path transform="translate(${x.toFixed(2)} 7) scale(${scale.toFixed(5)})" d="${AFRICA_PATH}" fill="#F4F4FA"/>
  <path d="M5 41C18 25 46 21 59 31" fill="none" stroke="#FA8D0C" stroke-width="5" stroke-linecap="round"/>
</svg>
`,
)
console.log('wrote src/app/icon.svg')
