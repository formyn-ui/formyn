import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "aspect-ratio",
  kind: "ui",
  title: "Aspect Ratio",
  description: "Keeps content at a fixed width-to-height ratio.",
  categories: ["layout"],
  files: [{ path: "aspect-ratio.tsx" }],
  dependencies: ["radix-ui"],
  registryDependencies: ["utils"],
  provenance: { tier: "built-on", libraries: ["radix-ui"] },
  a11y: {
    reducedMotion: "none",
    keyboard: true,
    notes: "Presentational only.",
  },
  useWhen: "Images, video, embeds, placeholders.",
  avoidWhen: "Text content that can overflow.",
})
