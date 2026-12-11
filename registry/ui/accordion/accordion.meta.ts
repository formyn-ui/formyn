import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "accordion",
  kind: "ui",
  title: "Accordion",
  description: "Stacked sections that expand with a height animation and a rotating chevron.",
  categories: ["display", "disclosure"],
  files: [{ path: "accordion.tsx" }],
  dependencies: ["radix-ui", "lucide-react"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Restyled to Formyn tokens and motion rules.",
  },
  a11y: {
    reducedMotion: "static",
    keyboard: true,
    notes:
      "Triggers are buttons inside headings; arrow keys move between them. Under reduced motion sections open instantly.",
  },
  useWhen: "FAQs, settings groups, long content split into parts.",
  avoidWhen: "Content people need to compare side by side.",
})
