import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "alert",
  kind: "ui",
  title: "Alert",
  description: "An inline callout with info, success, warning and destructive tones.",
  categories: ["feedback"],
  files: [{ path: "alert.tsx" }],
  dependencies: ["class-variance-authority"],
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
      "role=alert announces immediately. For static notes that shouldn't interrupt, override with role=note.",
  },
  useWhen: "Inline messages about the current page.",
  avoidWhen: "Transient confirmations (use a toast).",
})
