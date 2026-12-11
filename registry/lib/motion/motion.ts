/**
 * Shared motion presets for Formyn UI. One vocabulary for every animated item,
 * so durations and curves feel consistent across a page.
 */

/** Durations in milliseconds. */
export const duration = {
  instant: 100,
  fast: 160,
  base: 240,
  slow: 400,
  slower: 640,
} as const

/** Cubic-bezier curves, usable in CSS and in JS animation libraries. */
export const ease = {
  /** Default for elements entering the screen. */
  out: [0.16, 1, 0.3, 1],
  /** Elements leaving the screen. */
  in: [0.7, 0, 0.84, 0],
  /** Elements moving on screen. */
  inOut: [0.65, 0, 0.35, 1],
  /** Subtle overshoot for playful UI. */
  emphasized: [0.34, 1.36, 0.64, 1],
} as const satisfies Record<string, readonly [number, number, number, number]>

/** Spring presets in the shape `motion` (motion/react) expects. */
export const spring = {
  snappy: { type: "spring", stiffness: 520, damping: 38, mass: 1 },
  smooth: { type: "spring", stiffness: 260, damping: 30, mass: 1 },
  gentle: { type: "spring", stiffness: 140, damping: 22, mass: 1 },
  bouncy: { type: "spring", stiffness: 380, damping: 18, mass: 1 },
} as const

/** Formats a curve for CSS: cubicBezier(ease.out) → "cubic-bezier(0.16, 1, 0.3, 1)". */
export function cubicBezier(curve: readonly [number, number, number, number]) {
  return `cubic-bezier(${curve.join(", ")})`
}

/** Delay for the nth child of a staggered group, capped so long lists don't drag. */
export function stagger(index: number, step = 40, max = 400) {
  return Math.min(index * step, max)
}
