import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "toggle-group",
  kind: "ui",
  title: "Toggle Group",
  description: "A set of toggles where one or many can be on.",
  categories: ["actions"],
  files: [{ path: "toggle-group.tsx" }],
  dependencies: ["radix-ui", "class-variance-authority"],
  registryDependencies: ["utils", "toggle"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Restyled to Formyn tokens and motion rules.",
  },
  a11y: {
    reducedMotion: "reduced",
    keyboard: true,
    notes: "Arrow keys move focus within the group. Label the group.",
  },
  useWhen: "Alignment, view mode, filters.",
  avoidWhen: "",
})
