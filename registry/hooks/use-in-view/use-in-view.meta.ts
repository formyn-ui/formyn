import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "use-in-view",
  kind: "hook",
  title: "use-in-view",
  description:
    "Tracks whether an element is visible in the viewport, with optional once-only mode.",
  categories: ["hooks"],
  files: [{ path: "use-in-view.ts" }],
  registryDependencies: [],
  provenance: { tier: "original" },
  a11y: { reducedMotion: "none", keyboard: true },
})
