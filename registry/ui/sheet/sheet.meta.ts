import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "sheet",
  kind: "ui",
  title: "Sheet",
  description: "A panel that slides in from any edge and leaves the same way.",
  categories: ["overlays"],
  files: [{ path: "sheet.tsx" }],
  dependencies: ["radix-ui", "lucide-react"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "iOS-like easing, symmetric enter/exit paths, cross-fade under reduced motion.",
  },
  a11y: {
    reducedMotion: "crossfade",
    keyboard: true,
    notes: "A modal dialog: focus trapped, Escape closes. Include SheetTitle.",
  },
  useWhen: "Filters, navigation on mobile, secondary forms, details panels.",
  avoidWhen: "Short confirmations (use Dialog).",
})
