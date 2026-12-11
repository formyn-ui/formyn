import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "skeleton",
  kind: "ui",
  title: "Skeleton",
  description: "A loading placeholder with a soft shimmer.",
  categories: ["feedback"],
  files: [{ path: "skeleton.tsx" }],
  dependencies: [],
  registryDependencies: ["utils"],
  provenance: { tier: "original" },
  a11y: {
    reducedMotion: "static",
    keyboard: true,
    notes: "Hidden from screen readers. Mark the loading region with aria-busy.",
  },
  useWhen: "Content whose layout is known before data arrives.",
  avoidWhen: "Unknown layouts (use Spinner).",
})
