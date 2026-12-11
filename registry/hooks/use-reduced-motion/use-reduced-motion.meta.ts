import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "use-reduced-motion",
  kind: "hook",
  title: "use-reduced-motion",
  description: "Returns true when the user asks for reduced motion (prefers-reduced-motion).",
  categories: ["hooks"],
  files: [{ path: "use-reduced-motion.ts" }],
  registryDependencies: ["use-media-query"],
  provenance: { tier: "original" },
  a11y: { reducedMotion: "none", keyboard: true },
})
