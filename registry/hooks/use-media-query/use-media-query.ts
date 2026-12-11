import { useCallback, useSyncExternalStore } from "react"

/**
 * Subscribes to a CSS media query. Returns `defaultValue` during server rendering.
 *
 * @example const isDesktop = useMediaQuery("(min-width: 1024px)")
 */
export function useMediaQuery(query: string, defaultValue = false): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener("change", onChange)
      return () => list.removeEventListener("change", onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => defaultValue,
  )
}
