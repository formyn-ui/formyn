import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "pagination",
  kind: "ui",
  title: "Pagination",
  description: "Page navigation with previous, next, page links and an ellipsis.",
  categories: ["navigation"],
  files: [{ path: "pagination.tsx" }],
  dependencies: ["lucide-react"],
  registryDependencies: ["utils", "button"],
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
      "A nav landmark. The current page has aria-current=page. Previous and Next have descriptive labels.",
  },
  useWhen: "Long result lists split into pages.",
  avoidWhen: "Feeds where infinite loading fits better.",
})
