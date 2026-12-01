import Image from 'next/image'
import { site } from '@/content/site'

export function Logo({ className = 'h-12' }: { className?: string }) {
  if (!site.logo) return <span className="font-semibold">{site.name}</span>

  const { src, width, height } = site.logo
  return <Image src={src} width={width} height={height} alt={site.name} loading="eager" className={`w-auto ${className}`} />
}
