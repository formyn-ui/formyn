/**
 * Formyn UI token source of truth.
 *
 * Components are unbranded: they only read these semantic variables. Every preset is
 * generated from a lightness scale plus a hue/chroma tint, so no palette is copied
 * from another project. Formyn's own brand colors are NOT here (they live in apps/www).
 */

export type ThemeMode = "light" | "dark"
export type SemanticTokens = Record<string, string>

export interface Preset {
  name: string
  label: string
  /** OKLCH hue used to tint the gray scale. */
  hue: number
  /** OKLCH chroma of the tint (0 = pure neutral). */
  chroma: number
}

export const presets = [
  { name: "neutral", label: "Neutral", hue: 0, chroma: 0 },
  { name: "stone", label: "Stone", hue: 70, chroma: 0.006 },
  { name: "zinc", label: "Zinc", hue: 285, chroma: 0.006 },
  { name: "gray", label: "Gray", hue: 262, chroma: 0.012 },
  { name: "slate", label: "Slate", hue: 255, chroma: 0.02 },
] as const satisfies readonly Preset[]

export type PresetName = (typeof presets)[number]["name"]

/** Perceptual lightness per step of the gray scale. */
const scale = {
  50: 0.985,
  100: 0.968,
  200: 0.922,
  300: 0.87,
  400: 0.708,
  /** Form-control border: the lightest gray with 3:1 contrast on white (WCAG 1.4.11). */
  450: 0.64,
  500: 0.556,
  600: 0.442,
  700: 0.372,
  800: 0.274,
  900: 0.208,
  950: 0.145,
} as const

type Step = keyof typeof scale

const round = (n: number) => Number(n.toFixed(4))

function gray(preset: Preset, step: Step): string {
  const l = scale[step]
  // Taper the tint at the extremes so near-white and near-black stay clean.
  const taper = step === 50 || step === 950 ? 0.5 : 1
  const c = round(preset.chroma * taper)
  return c === 0 ? `oklch(${l} 0 0)` : `oklch(${l} ${c} ${preset.hue})`
}

const white = "oklch(1 0 0)"

/** Status and chart colors are shared by every preset. */
const fixed = {
  light: {
    destructive: "oklch(0.577 0.215 27)",
    "destructive-foreground": white,
    success: "oklch(0.56 0.14 152)",
    "success-foreground": white,
    warning: "oklch(0.8 0.15 82)",
    "warning-foreground": "oklch(0.25 0.05 70)",
    info: "oklch(0.55 0.15 245)",
    "info-foreground": white,
    "chart-1": "oklch(0.62 0.17 255)",
    "chart-2": "oklch(0.68 0.14 165)",
    "chart-3": "oklch(0.72 0.16 60)",
    "chart-4": "oklch(0.6 0.19 305)",
    "chart-5": "oklch(0.66 0.19 20)",
  },
  dark: {
    destructive: "oklch(0.68 0.19 24)",
    "destructive-foreground": white,
    success: "oklch(0.7 0.15 152)",
    "success-foreground": "oklch(0.2 0.04 152)",
    warning: "oklch(0.83 0.15 82)",
    "warning-foreground": "oklch(0.25 0.05 70)",
    info: "oklch(0.7 0.13 245)",
    "info-foreground": "oklch(0.2 0.04 245)",
    "chart-1": "oklch(0.7 0.15 255)",
    "chart-2": "oklch(0.74 0.13 165)",
    "chart-3": "oklch(0.78 0.15 60)",
    "chart-4": "oklch(0.68 0.18 305)",
    "chart-5": "oklch(0.72 0.17 20)",
  },
} satisfies Record<ThemeMode, SemanticTokens>

export function buildTheme(preset: Preset, mode: ThemeMode): SemanticTokens {
  const g = (s: Step) => gray(preset, s)
  if (mode === "light") {
    return {
      background: white,
      foreground: g(950),
      card: white,
      "card-foreground": g(950),
      popover: white,
      "popover-foreground": g(950),
      primary: g(900),
      "primary-foreground": g(50),
      secondary: g(100),
      "secondary-foreground": g(900),
      muted: g(100),
      "muted-foreground": g(600),
      accent: g(100),
      "accent-foreground": g(900),
      border: g(200),
      input: g(450),
      ring: g(400),
      ...fixed.light,
      sidebar: g(50),
      "sidebar-foreground": g(950),
      "sidebar-primary": g(900),
      "sidebar-primary-foreground": g(50),
      "sidebar-accent": g(100),
      "sidebar-accent-foreground": g(900),
      "sidebar-border": g(200),
      "sidebar-ring": g(400),
    }
  }
  return {
    background: g(950),
    foreground: g(50),
    card: g(900),
    "card-foreground": g(50),
    popover: g(900),
    "popover-foreground": g(50),
    primary: g(200),
    "primary-foreground": g(900),
    secondary: g(800),
    "secondary-foreground": g(50),
    muted: g(800),
    "muted-foreground": g(400),
    accent: g(800),
    "accent-foreground": g(50),
    border: "oklch(1 0 0 / 10%)",
    input: "oklch(1 0 0 / 36%)", // 3:1 on the dark background
    ring: g(500),
    ...fixed.dark,
    sidebar: g(900),
    "sidebar-foreground": g(50),
    "sidebar-primary": g(200),
    "sidebar-primary-foreground": g(900),
    "sidebar-accent": g(800),
    "sidebar-accent-foreground": g(50),
    "sidebar-border": "oklch(1 0 0 / 10%)",
    "sidebar-ring": g(500),
  }
}

export const radius = "0.625rem"

export function getPreset(name: PresetName): Preset {
  const preset = presets.find((p) => p.name === name)
  if (!preset) throw new Error(`Unknown preset: ${name}`)
  return preset
}

/** Light and dark tokens for one preset, in the shape of a shadcn `cssVars` field. */
export function cssVars(name: PresetName) {
  const preset = getPreset(name)
  return {
    theme: { radius },
    light: buildTheme(preset, "light"),
    dark: buildTheme(preset, "dark"),
  }
}

/** Semantic token names every theme defines (used for the Tailwind mapping). */
export const tokenNames = Object.keys(buildTheme(presets[0], "light"))
