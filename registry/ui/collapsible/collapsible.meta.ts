import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "collapsible",
  kind: "ui",
  title: "Collapsible",
  description: "Show and hide one region with a height animation.",
  categories: ["disclosure"],
  files: [{ path: "collapsible.tsx" }],
  dependencies: ["radix-ui"],
  registryDependencies: ["utils"],
  provenance: { tier: "built-on", libraries: ["radix-ui"] },
  a11y: {
    reducedMotion: "static",
    keyboard: true,
    notes:
      "The trigger gets aria-expanded and aria-controls. Give icon-only triggers an aria-label.",
  },
  useWhen: "One expandable region.",
  avoidWhen: "Several related regions (use Accordion).",
})
