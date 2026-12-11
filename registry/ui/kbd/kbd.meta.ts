import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "kbd",
  kind: "ui",
  title: "Kbd",
  description: "Displays a keyboard key or shortcut.",
  categories: ["display"],
  files: [{ path: "kbd.tsx" }],
  dependencies: [],
  registryDependencies: ["utils"],
  provenance: { tier: "original" },
  a11y: {
    reducedMotion: "none",
    keyboard: true,
    notes: "Uses the semantic `<kbd>` element.",
  },
  useWhen: "Shortcut hints in menus, tooltips and docs.",
  avoidWhen: "",
})
