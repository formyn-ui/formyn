import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "hover-card",
  kind: "ui",
  title: "Hover Card",
  description: "A preview card that appears when hovering or focusing a link.",
  categories: ["overlays"],
  files: [{ path: "hover-card.tsx" }],
  dependencies: ["radix-ui"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Restyled to Formyn tokens and motion rules.",
  },
  a11y: {
    reducedMotion: "crossfade",
    keyboard: true,
    notes:
      "Also opens on keyboard focus. Content must be supplementary: touch users may never see it.",
  },
  useWhen: "Profile and link previews.",
  avoidWhen: "Essential content or actions.",
})
