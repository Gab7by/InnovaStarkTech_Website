// Turns images in .captures/<slug>/ into web-ready WebP in src/content/images/projects/<slug>/.
//   npm run images            convert everything in .captures/
//   npm run images:check      fail if any published image breaks the limits
// Wide images (over 800px) are capped at 1600px and 200KB; narrower (phone) ones at 750px and 120KB.
// Images are never enlarged, and metadata is stripped.
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { extname, join, parse } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = fileURLToPath(new URL('..', import.meta.url))
const captures = join(root, '.captures')
const published = join(root, 'src/content/images/projects')
const LIMITS = { wide: { width: 1600, bytes: 200 * 1024 }, narrow: { width: 750, bytes: 120 * 1024 } }
const SOURCE = /\.(png|jpe?g|webp|avif)$/i

const listDirs = (dir) => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory()) : [])
const kindOf = (width) => (width > 800 ? LIMITS.wide : LIMITS.narrow)

async function convert(source, target) {
  const { width = 0 } = await sharp(source).metadata()
  const limit = kindOf(width)
  let output
  for (const quality of [82, 76, 70, 64, 58, 50]) {
    output = await sharp(source).resize({ width: limit.width, withoutEnlargement: true }).webp({ quality }).toBuffer()
    if (output.length <= limit.bytes) {
      await sharp(output).toFile(target)
      return { quality, bytes: output.length }
    }
  }
  throw new Error(`${source} cannot be made smaller than ${limit.bytes} bytes`)
}

async function check() {
  let failures = 0
  for (const dir of listDirs(published)) {
    for (const file of readdirSync(join(published, dir.name))) {
      const path = join(published, dir.name, file)
      if (extname(file) !== '.webp') {
        console.error(`not webp: ${dir.name}/${file}`)
        failures++
        continue
      }
      const { width = 0 } = await sharp(path).metadata()
      const limit = kindOf(width)
      if (width > LIMITS.wide.width || statSync(path).size > limit.bytes) {
        console.error(`too large: ${dir.name}/${file} (${width}px, ${statSync(path).size} bytes)`)
        failures++
      }
    }
  }
  console.log(failures ? `${failures} problem(s)` : 'all published images are within limits')
  process.exit(failures ? 1 : 0)
}

if (process.argv.includes('--check')) await check()

for (const dir of listDirs(captures)) {
  const out = join(published, dir.name)
  mkdirSync(out, { recursive: true })
  for (const file of readdirSync(join(captures, dir.name)).filter((name) => SOURCE.test(name))) {
    const result = await convert(join(captures, dir.name, file), join(out, `${parse(file).name}.webp`))
    console.log(`${dir.name}/${parse(file).name}.webp  quality ${result.quality}, ${Math.round(result.bytes / 1024)}KB`)
  }
}
