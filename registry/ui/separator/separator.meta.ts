import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "separator",
  kind: "ui",
  title: "Separator",
  description: "A thin horizontal or vertical divider.",
  categories: ["layout"],
  files: [{ path: "separator.tsx" }],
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
    notes: "Decorative by default. Set decorative={false} when it separates meaningful groups.",
  },
  useWhen: "Dividing groups of content.",
  avoidWhen: "Spacing (use gap).",
})
