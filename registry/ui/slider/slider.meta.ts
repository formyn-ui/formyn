import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "slider",
  kind: "ui",
  title: "Slider",
  description: "Pick a value or a range by dragging. The track thickens on hover.",
  categories: ["forms"],
  files: [{ path: "slider.tsx" }],
  dependencies: ["radix-ui"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Hover-thickening track, larger thumb hit area, press feedback.",
  },
  a11y: {
    reducedMotion: "reduced",
    keyboard: true,
    notes: "Arrow keys step, Page Up/Down jump, Home/End go to the ends. Give each thumb a label.",
  },
  useWhen: "Volume, price ranges, any approximate value.",
  avoidWhen: "Precise values (pair with a number input).",
})
