import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "motion",
  kind: "lib",
  title: "Motion presets",
  description:
    "Shared durations, easing curves, spring presets and stagger helper used by Formyn's animated items.",
  categories: ["motion"],
  files: [{ path: "motion.ts" }],
  provenance: { tier: "original" },
  a11y: { reducedMotion: "none", keyboard: true },
})
