import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "radio-group",
  kind: "ui",
  title: "Radio Group",
  description: "A set of options where only one can be selected.",
  categories: ["forms"],
  files: [{ path: "radio-group.tsx" }],
  dependencies: ["radix-ui"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Indicator scales in with a blur; larger hit area.",
  },
  a11y: {
    reducedMotion: "crossfade",
    keyboard: true,
    notes: "Arrow keys move between options. Label the group (aria-label or a visible legend).",
  },
  useWhen: "Mutually exclusive choices with 2–6 options.",
  avoidWhen: "Long lists (use Select).",
})
