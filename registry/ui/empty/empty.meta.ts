import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "empty",
  kind: "ui",
  title: "Empty",
  description: "An empty state with icon, title, description and actions that stagger in.",
  categories: ["feedback", "layout"],
  files: [{ path: "empty.tsx" }],
  dependencies: [],
  registryDependencies: ["utils"],
  provenance: { tier: "original" },
  a11y: {
    reducedMotion: "crossfade",
    keyboard: true,
    notes: "Use a real heading level inside EmptyTitle if it starts a section.",
  },
  useWhen: "No data yet, no results, first run.",
  avoidWhen: "Errors (use Alert).",
})
