import Image from 'next/image'
import { site } from '@/content/site'

export function Logo({ className = 'h-12' }: { className?: string }) {
  if (!site.logo) return <span className="font-semibold">{site.name}</span>

  const { src, width, height, plate } = site.logo
  return (
    <span className={`inline-flex ${plate ? 'rounded-field bg-ink px-2 py-1' : ''}`}>
      <Image src={src} width={width} height={height} alt={site.name} loading="eager" className={`w-auto ${className}`} />
    </span>
  )
}
