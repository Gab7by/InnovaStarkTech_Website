import type { ReactNode } from 'react'

/** Re-mounts on each navigation, giving the new page a small settle. Text is never hidden. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>
}
