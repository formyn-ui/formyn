import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "popover",
  kind: "ui",
  title: "Popover",
  description: "Floating content anchored to a trigger, growing from it on a frosted surface.",
  categories: ["overlays"],
  files: [{ path: "popover.tsx" }],
  dependencies: ["radix-ui"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes:
      "Trigger-anchored origin, frosted material with reduced-transparency and high-contrast fallbacks.",
  },
  a11y: {
    reducedMotion: "crossfade",
    keyboard: true,
    notes: "Focus moves into the popover and returns on close. Escape closes.",
  },
  useWhen: "Small forms, settings, rich pickers near their trigger.",
  avoidWhen: "Hover-only info (use Tooltip or Hover Card).",
})
