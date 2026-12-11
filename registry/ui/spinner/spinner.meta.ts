import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "spinner",
  kind: "ui",
  title: "Spinner",
  description:
    "An eight-bar activity indicator that slows down, rather than stops, under reduced motion.",
  categories: ["feedback"],
  files: [{ path: "spinner.tsx" }],
  dependencies: [],
  registryDependencies: ["utils"],
  provenance: { tier: "original" },
  a11y: {
    reducedMotion: "reduced",
    keyboard: true,
    notes: "role=status with a label (default Loading).",
  },
  useWhen: "Short indeterminate waits; inside buttons.",
  avoidWhen: "Long jobs with known progress (use Progress).",
})
