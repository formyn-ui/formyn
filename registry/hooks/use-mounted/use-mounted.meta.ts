import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "use-mounted",
  kind: "hook",
  title: "use-mounted",
  description:
    "Returns true after the component has mounted on the client. Useful to avoid hydration mismatches.",
  categories: ["hooks"],
  files: [{ path: "use-mounted.ts" }],
  registryDependencies: [],
  provenance: { tier: "original" },
  a11y: { reducedMotion: "none", keyboard: true },
})
