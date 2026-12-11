import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "checkbox",
  kind: "ui",
  title: "Checkbox",
  description: "A checkbox whose check mark draws itself in. Supports an indeterminate state.",
  categories: ["forms"],
  files: [{ path: "checkbox.tsx" }],
  dependencies: ["radix-ui"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Self-drawing check mark, press feedback, larger hit area.",
  },
  a11y: {
    reducedMotion: "crossfade",
    keyboard: true,
    notes:
      "Keyboard: Space toggles. Hit area extends to 24px. Under reduced motion the check fades instead of drawing.",
  },
  useWhen: "Independent on/off options, multi-select lists.",
  avoidWhen: "Settings that apply immediately (use Switch).",
})
