import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "utils",
  kind: "lib",
  title: "utils",
  description: "The cn() helper: merges class names and resolves conflicting Tailwind classes.",
  files: [{ path: "utils.ts" }],
  dependencies: ["clsx", "tailwind-merge"],
  provenance: { tier: "built-on", libraries: ["clsx", "tailwind-merge"] },
  a11y: { reducedMotion: "none", keyboard: true },
})
