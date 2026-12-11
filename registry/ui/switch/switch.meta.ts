import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "switch",
  kind: "ui",
  title: "Switch",
  description: "A toggle for settings that apply immediately. The thumb stretches while pressed.",
  categories: ["forms"],
  files: [{ path: "switch.tsx" }],
  dependencies: ["radix-ui"],
  registryDependencies: ["utils"],
  provenance: { tier: "built-on", libraries: ["radix-ui"] },
  a11y: {
    reducedMotion: "static",
    keyboard: true,
    notes: "role=switch. Space toggles. Under reduced motion the thumb jumps without sliding.",
  },
  useWhen: "Instant on/off settings.",
  avoidWhen: "Choices submitted with a form (use Checkbox).",
})
