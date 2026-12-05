import Image from 'next/image'
import type { Shot } from '@/content/types'

/**
 * One real screenshot at its true size. `crop` shows the top of a tall page in a fixed frame, for
 * grids. Phone screenshots are kept narrow so they never stretch.
 */
export function Screenshot({
  shot,
  preload,
  sizes,
  crop,
}: {
  shot: Shot
  preload?: boolean
  sizes?: string
  crop?: boolean
}) {
  const mobile = shot.device === 'mobile'
  const fit = crop && !mobile ? 'aspect-[16/10] object-cover object-top' : 'h-auto'

  return (
    <Image
      src={shot.src}
      alt={shot.alt}
      preload={preload}
      sizes={sizes ?? (mobile ? '260px' : '(min-width: 1024px) 560px, 100vw')}
      className={`w-full rounded-field border border-line ${fit} ${mobile ? 'mx-auto max-w-[16.25rem]' : ''}`}
    />
  )
}
