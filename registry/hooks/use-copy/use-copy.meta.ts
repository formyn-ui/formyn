import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "use-copy",
  kind: "hook",
  title: "use-copy",
  description: "Copies text to the clipboard and exposes a temporary copied state for feedback.",
  categories: ["hooks"],
  files: [{ path: "use-copy.ts" }],
  registryDependencies: [],
  provenance: { tier: "original" },
  a11y: { reducedMotion: "none", keyboard: true },
})
