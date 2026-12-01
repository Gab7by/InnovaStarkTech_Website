import { AFRICA_PATH, AFRICA_VIEWBOX, GHANA_POINT } from './africa-path'
import { ARC, arcHalf } from './arc-path'

const CANVAS = { width: 1000, height: ARC.cy * 2 }

/** The brand visual: Africa inside the logo's orbit, with Ghana marked. Purely decorative. */
export function Orbit({ variant }: { variant: 'hero' | 'band' | 'lost' }) {
  const showAfrica = variant !== 'band'
  const light = `orbit-light-${variant}`
  const rotate = `rotate(${ARC.tilt} ${ARC.cx} ${ARC.cy})`
  const left = ARC.cx - AFRICA_VIEWBOX.width / 2
  const top = ARC.cy - AFRICA_VIEWBOX.height / 2
  const viewBox = showAfrica ? `0 0 ${CANVAS.width} ${CANVAS.height}` : `0 90 ${CANVAS.width} 240`

  return (
    <svg viewBox={viewBox} aria-hidden="true" focusable="false" className="block h-auto w-full" fill="none">
      <defs>
        <linearGradient
          id={light}
          gradientUnits="userSpaceOnUse"
          x1={ARC.cx - ARC.rx}
          x2={ARC.cx + ARC.rx}
          y1={ARC.cy}
          y2={ARC.cy}
        >
          <stop offset="0" stopColor="var(--color-orange)" stopOpacity="0" />
          <stop offset="0.3" stopColor="var(--color-orange)" />
          <stop offset="0.7" stopColor="var(--color-orange)" />
          <stop offset="1" stopColor="var(--color-orange)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* The band shows only the front sweep, as the logo does. */}
      {showAfrica && (
        <g transform={rotate} stroke={`url(#${light})`}>
          <path className="orbit-draw" d={arcHalf('back')} pathLength="1" strokeWidth="2" opacity="0.35" />
        </g>
      )}

      {showAfrica && (
        <g transform={`translate(${left} ${top})`}>
          <path d={AFRICA_PATH} fill="var(--color-navy)" stroke="var(--color-line-strong)" strokeWidth="1" />
          <circle cx={GHANA_POINT.x} cy={GHANA_POINT.y} r="6" fill="var(--color-orange)" />
          <circle cx={GHANA_POINT.x} cy={GHANA_POINT.y} r="15" stroke="var(--color-orange)" opacity="0.45" />
        </g>
      )}

      <g transform={rotate}>
        <g stroke={`url(#${light})`} strokeLinecap="round">
          <path className="orbit-draw orbit-draw-late" d={arcHalf('front')} pathLength="1" strokeWidth="14" opacity="0.16" />
          <path className="orbit-draw orbit-draw-late" d={arcHalf('front')} pathLength="1" strokeWidth="3" />
        </g>
        <path
          className="orbit-comet"
          d={arcHalf('front')}
          pathLength="1"
          stroke="var(--color-ink)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}
