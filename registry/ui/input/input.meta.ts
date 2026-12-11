import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "input",
  kind: "ui",
  title: "Input",
  description: "A text field with focus, invalid and disabled states, and file input styling.",
  categories: ["forms"],
  files: [{ path: "input.tsx" }],
  dependencies: [],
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
    notes: "Always pair with a Label or aria-label. Set aria-invalid to show the error state.",
  },
  useWhen: "Single-line text, email, password, number and file input.",
  avoidWhen: "Multi-line text (use Textarea).",
})
