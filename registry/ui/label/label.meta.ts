import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "label",
  kind: "ui",
  title: "Label",
  description: "An accessible label for form controls, with disabled-state styling.",
  categories: ["forms"],
  files: [{ path: "label.tsx" }],
  dependencies: ["radix-ui"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Restyled to Formyn tokens and motion rules.",
  },
  a11y: {
    reducedMotion: "none",
    keyboard: true,
    notes: "Associate with a control via htmlFor, or wrap the control.",
  },
  useWhen: "Every form control.",
  avoidWhen: "Headings or decorative text.",
})
