import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "dialog",
  kind: "ui",
  title: "Dialog",
  description:
    "A modal window that materializes over a dimmed backdrop and returns focus when it closes.",
  categories: ["overlays"],
  files: [{ path: "dialog.tsx" }],
  dependencies: ["radix-ui", "lucide-react"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Scale-and-fade entry with shorter exit, light scrim blur, contained scrolling.",
  },
  a11y: {
    reducedMotion: "crossfade",
    keyboard: true,
    notes:
      "Focus is trapped inside and returns to the trigger. Escape closes. Always include DialogTitle (visually hidden if needed).",
  },
  useWhen: "Focused tasks that block the page: editing, confirming, short forms.",
  avoidWhen:
    "Destructive confirmations (use Alert Dialog); non-blocking info (use Popover or Sheet).",
})
