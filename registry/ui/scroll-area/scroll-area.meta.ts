import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "scroll-area",
  kind: "ui",
  title: "Scroll Area",
  description: "A custom-styled scroll container with a thin scrollbar that thickens on hover.",
  categories: ["layout"],
  files: [{ path: "scroll-area.tsx" }],
  dependencies: ["radix-ui"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Restyled to Formyn tokens and motion rules.",
  },
  a11y: {
    reducedMotion: "none",
    keyboard: true,
    notes:
      "Native scrolling is preserved. The viewport is focusable for keyboard scrolling; give the area an aria-label.",
  },
  useWhen: "Fixed-height lists and panels.",
  avoidWhen: "Whole-page scrolling.",
})
