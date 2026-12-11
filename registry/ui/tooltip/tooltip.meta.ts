import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "tooltip",
  kind: "ui",
  title: "Tooltip",
  description: "A short label on hover or focus. After the first one, neighbors open instantly.",
  categories: ["overlays"],
  files: [{ path: "tooltip.tsx" }],
  dependencies: ["radix-ui"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Quick fade with skip-delay for toolbars; keyboard shortcut styling.",
  },
  a11y: {
    reducedMotion: "crossfade",
    keyboard: true,
    notes: "Opens on focus as well as hover. Never put essential information only in a tooltip.",
  },
  useWhen: "Labels for icon buttons, shortcut hints.",
  avoidWhen: "Interactive content (use Popover).",
})
