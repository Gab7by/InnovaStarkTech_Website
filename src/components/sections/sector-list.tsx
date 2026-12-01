import Link from 'next/link'
import type { Sector } from '@/content/types'

/** One full-width, tappable row per sector. */
export function SectorList({ sectors }: { sectors: Sector[] }) {
  return (
    <ul className="border-t border-line">
      {sectors.map((sector) => (
        <li key={sector.id} className="reveal border-b border-line">
          <Link href={`/industries#${sector.id}`} className="group block py-7">
            <h3 className="text-h3 group-hover:text-orange">{sector.name}</h3>
            <p className="mt-2 max-w-[60ch] text-ink-muted">{sector.challenge}</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
