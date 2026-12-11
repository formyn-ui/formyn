import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "input-group",
  kind: "ui",
  title: "Input Group",
  description: "An input with leading or trailing add-ons such as icons, text, keys or buttons.",
  categories: ["forms"],
  files: [{ path: "input-group.tsx" }],
  dependencies: [],
  registryDependencies: ["utils", "button", "kbd"],
  provenance: { tier: "original" },
  a11y: {
    reducedMotion: "none",
    keyboard: true,
    notes: "The group has role=group. Mark decorative icons aria-hidden. Label the inner input.",
  },
  useWhen: "Search fields, URL prefixes, inputs with inline actions.",
  avoidWhen: "Plain inputs with no add-on.",
})
