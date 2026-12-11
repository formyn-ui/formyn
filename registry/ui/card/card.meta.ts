import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "card",
  kind: "ui",
  title: "Card",
  description:
    "A surface for grouped content, with layered-shadow elevation that still draws an edge in forced-colors mode.",
  categories: ["layout", "display"],
  files: [{ path: "card.tsx" }],
  dependencies: [],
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
    notes: "Purely presentational. Use a heading inside CardTitle when the card starts a section.",
  },
  useWhen: "Dashboards, settings groups, summaries.",
  avoidWhen: "Wrapping every element; nested cards.",
})
