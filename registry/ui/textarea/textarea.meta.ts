import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "textarea",
  kind: "ui",
  title: "Textarea",
  description: "A multi-line text field that grows with its content.",
  categories: ["forms"],
  files: [{ path: "textarea.tsx" }],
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
    notes: "Pair with a Label. Scrolling inside it never scrolls the page (overscroll contained).",
  },
  useWhen: "Messages, descriptions, comments.",
  avoidWhen: "Short single values.",
})
