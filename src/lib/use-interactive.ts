import { useSyncExternalStore } from 'react'

const never = () => () => {}

/** False in the server's HTML and during hydration, true once the page is interactive. */
export const useInteractive = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  )
