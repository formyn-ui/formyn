import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "breadcrumb",
  kind: "ui",
  title: "Breadcrumb",
  description: "Shows where the current page sits in the hierarchy.",
  categories: ["navigation"],
  files: [{ path: "breadcrumb.tsx" }],
  dependencies: ["radix-ui", "lucide-react"],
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
      "A nav landmark labelled Breadcrumb. The current page has aria-current=page. Separators are hidden from screen readers.",
  },
  useWhen: "Deep hierarchies: docs, file browsers, shops.",
  avoidWhen: "Flat sites with one or two levels.",
})
