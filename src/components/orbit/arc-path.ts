/**
 * The orbit follows the sweep in the InnovaStark logo: a shallow dome that passes in front,
 * leaning slightly upward, and closes behind the continent.
 */
export const ARC = { cx: 500, cy: 240, rx: 470, ry: 110, tilt: -8 } as const

/** Half of the ellipse, drawn left to right. Apply `rotate(ARC.tilt ARC.cx ARC.cy)` to it. */
export function arcHalf(half: 'front' | 'back'): string {
  const { cx, cy, rx, ry } = ARC
  const sweep = half === 'front' ? 1 : 0
  return `M${cx - rx} ${cy}A${rx} ${ry} 0 0 ${sweep} ${cx + rx} ${cy}`
}
