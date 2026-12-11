import { useMediaQuery } from "@/hooks/use-media-query"

/**
 * True when the user has asked the system to reduce motion.
 * Every animated Formyn item checks this and falls back to a static or crossfade state.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)")
}
