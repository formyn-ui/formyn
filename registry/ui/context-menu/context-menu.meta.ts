import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "context-menu",
  kind: "ui",
  title: "Context Menu",
  description: "A menu that opens on right-click or long-press.",
  categories: ["overlays"],
  files: [{ path: "context-menu.tsx" }],
  dependencies: ["radix-ui", "lucide-react"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Restyled to Formyn tokens and motion rules.",
  },
  a11y: {
    reducedMotion: "crossfade",
    keyboard: true,
    notes:
      "Also opens with the keyboard context-menu key and Shift+F10. Always offer the same actions elsewhere.",
  },
  useWhen: "Power-user shortcuts on canvases, files, rows.",
  avoidWhen: "The only way to reach an action.",
})
