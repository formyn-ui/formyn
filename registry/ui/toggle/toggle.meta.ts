import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "toggle",
  kind: "ui",
  title: "Toggle",
  description: "A two-state button, such as bold on or off.",
  categories: ["actions"],
  files: [{ path: "toggle.tsx" }],
  dependencies: ["radix-ui", "class-variance-authority"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Restyled to Formyn tokens and motion rules.",
  },
  a11y: {
    reducedMotion: "reduced",
    keyboard: true,
    notes: "aria-pressed reflects the state. Icon-only toggles need aria-label.",
  },
  useWhen: "Formatting toolbars, view options.",
  avoidWhen: "Navigation.",
})
