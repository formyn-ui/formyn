import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "use-media-query",
  kind: "hook",
  title: "use-media-query",
  description: "Subscribes to a CSS media query and returns whether it matches. SSR-safe.",
  categories: ["hooks"],
  files: [{ path: "use-media-query.ts" }],
  registryDependencies: [],
  provenance: { tier: "original" },
  a11y: { reducedMotion: "none", keyboard: true },
})
