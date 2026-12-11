import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "button-group",
  kind: "ui",
  title: "Button Group",
  description: "Joins related buttons into one segmented control.",
  categories: ["actions"],
  files: [{ path: "button-group.tsx" }],
  dependencies: [],
  registryDependencies: ["utils", "button"],
  provenance: { tier: "original" },
  a11y: {
    reducedMotion: "none",
    keyboard: true,
    notes: "role=group. Give the group an aria-label when its purpose isn't obvious.",
  },
  useWhen: "Split buttons, toolbars, related actions.",
  avoidWhen: "Single-choice selection (use Toggle Group).",
})
