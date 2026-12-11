import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "tabs",
  kind: "ui",
  title: "Tabs",
  description: "Switch between views. A pill indicator glides to the active tab.",
  categories: ["navigation"],
  files: [{ path: "tabs.tsx" }],
  dependencies: ["radix-ui"],
  registryDependencies: ["utils"],
  provenance: { tier: "built-on", libraries: ["radix-ui"] },
  a11y: {
    reducedMotion: "static",
    keyboard: true,
    notes:
      "Arrow keys move between tabs; Home/End jump. Under reduced motion the indicator moves without sliding.",
  },
  useWhen: "Sibling views of the same content.",
  avoidWhen: "Sequential steps (use a stepper); page navigation (use links).",
})
