import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "command",
  kind: "ui",
  title: "Command",
  description: "A fast, filterable command palette. The list height animates as results change.",
  categories: ["navigation", "overlays"],
  files: [{ path: "command.tsx" }],
  dependencies: ["cmdk", "lucide-react"],
  registryDependencies: ["utils", "dialog"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Animated list height, palette dialog positioned high on screen.",
  },
  a11y: {
    reducedMotion: "reduced",
    keyboard: true,
    notes:
      "Arrow keys move, Enter selects. CommandDialog includes a hidden title for screen readers.",
  },
  useWhen: "⌘K palettes, searchable menus, quick switchers.",
  avoidWhen: "Small fixed option lists.",
})
