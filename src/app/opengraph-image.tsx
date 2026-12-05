import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { colors } from '@/lib/theme'
import { SHARE_IMAGE, SITE_NAME } from '@/lib/seo'

export const alt = SITE_NAME
export const size = { width: SHARE_IMAGE.width, height: SHARE_IMAGE.height }
export const contentType = 'image/png'

export default async function ShareImage() {
  const [font, logo] = await Promise.all([
    readFile(join(process.cwd(), 'src/assets/fonts/Unbounded-600.ttf')),
    readFile(join(process.cwd(), 'public/brand/logo-reversed.svg'), 'base64'),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: colors.canvas,
          color: colors.ink,
          fontFamily: 'Unbounded',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- the image renderer needs a plain img */}
        <img src={`data:image/svg+xml;base64,${logo}`} width={300} height={138} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 54, lineHeight: 1.2 }}>
          <span>We don&apos;t just build software.</span>
          <span>We solve real problems.</span>
        </div>
        <svg width="1056" height="60" viewBox="0 0 1056 60" fill="none">
          <path d="M0 56C300 4 756 4 1056 56" stroke={colors.orange} strokeWidth="6" strokeLinecap="round" />
        </svg>
      </div>
    ),
    { ...size, fonts: [{ name: 'Unbounded', data: font, weight: 600, style: 'normal' }] },
  )
}
