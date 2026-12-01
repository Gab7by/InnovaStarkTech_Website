import type { ReactNode } from 'react'
import type { SectorId } from '@/content/types'

// Original line drawings in the same language as the orbit: thin strokes, one orange sweep.
const glyphs: Record<SectorId, ReactNode> = {
  healthcare: (
    <>
      <path d="M136 66h48v30h30v48h-30v30h-48v-30h-30V96h30z" />
      <path d="M112 120h30l8-18 16 36 10-26 6 8h26" stroke="var(--color-ink)" />
    </>
  ),
  education: (
    <>
      <path d="M160 88c-18-14-42-17-64-12v88c22-5 46-2 64 12 18-14 42-17 64-12V76c-22-5-46-2-64 12z" />
      <path d="M160 88v88" />
      <path d="M112 98c11-1 23 1 32 6M112 118c11-1 23 1 32 6M176 104c9-5 21-7 32-6M176 124c9-5 21-7 32-6" stroke="var(--color-ink)" />
    </>
  ),
  agriculture: (
    <>
      <path d="M160 158V96" stroke="var(--color-ink)" />
      <path d="M160 112c-2-24-20-38-46-38 0 26 18 40 46 38zM160 96c2-22 18-34 42-34 0 24-17 36-42 34z" stroke="var(--color-ink)" />
      <path d="M92 164c44-10 92-10 136 0M104 180c36-7 76-7 112 0" />
    </>
  ),
  'small-business': (
    <>
      <path d="M104 108v64h112v-64" />
      <path d="M96 108l14-36h100l14 36" />
      <path d="M96 108c0 17 25 17 25 0 0 17 26 17 26 0 0 17 26 17 26 0 0 17 26 17 26 0 0 17 25 17 25 0" stroke="var(--color-ink)" />
      <path d="M142 172v-32h36v32" />
    </>
  ),
}

export function SectorArt({ sector }: { sector: SectorId }) {
  const orbit = 'rotate(-8 160 120)'

  return (
    <svg
      viewBox="0 0 320 240"
      aria-hidden="true"
      focusable="false"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="block h-auto w-full max-w-sm"
    >
      <path d="M12 120A148 42 0 0 0 308 120" transform={orbit} stroke="var(--color-line)" />
      <g stroke="var(--color-line-strong)">{glyphs[sector]}</g>
      <path d="M12 120A148 42 0 0 1 82 84" transform={orbit} stroke="var(--color-orange)" />
      <path d="M238 84A148 42 0 0 1 308 120" transform={orbit} stroke="var(--color-orange)" />
    </svg>
  )
}
