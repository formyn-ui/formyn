import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "table",
  kind: "ui",
  title: "Table",
  description: "A styled semantic table with tabular numbers and contained horizontal scrolling.",
  categories: ["display"],
  files: [{ path: "table.tsx" }],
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
    notes:
      "Real table semantics. Add a TableCaption so screen readers announce what the table holds.",
  },
  useWhen: "Rows of comparable data.",
  avoidWhen: "Layout. For sorting and filtering, compose a data table on top.",
})
