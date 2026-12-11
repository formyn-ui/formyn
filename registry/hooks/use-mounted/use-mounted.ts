import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

/** False during server rendering and hydration, true once running on the client. */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
