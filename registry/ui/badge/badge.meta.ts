import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "badge",
  kind: "ui",
  title: "Badge",
  description: "A small status or label pill with semantic variants.",
  categories: ["display"],
  files: [{ path: "badge.tsx" }],
  dependencies: ["radix-ui", "class-variance-authority"],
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
    notes: "Don't rely on color alone: the label text carries the meaning.",
  },
  useWhen: "Statuses, counts, tags.",
  avoidWhen: "Buttons; long text.",
})
