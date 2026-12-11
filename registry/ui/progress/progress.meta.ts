import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "progress",
  kind: "ui",
  title: "Progress",
  description: "A determinate bar that eases to its value, or an indeterminate sweep.",
  categories: ["feedback"],
  files: [{ path: "progress.tsx" }],
  dependencies: ["radix-ui"],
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
    notes:
      "role=progressbar with aria-valuenow. Give it an aria-label. Under reduced motion the indeterminate bar pulses instead of sweeping.",
  },
  useWhen: "Uploads, multi-step jobs.",
  avoidWhen: "Short waits under a second.",
})
