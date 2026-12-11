import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "alert-dialog",
  kind: "ui",
  title: "Alert Dialog",
  description: "A modal that interrupts to confirm an important or destructive action.",
  categories: ["overlays"],
  files: [{ path: "alert-dialog.tsx" }],
  dependencies: ["radix-ui"],
  registryDependencies: ["utils", "button"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Restyled to Formyn tokens and motion rules.",
  },
  a11y: {
    reducedMotion: "crossfade",
    keyboard: true,
    notes:
      "role=alertdialog. Clicking outside does not close it; the user must choose. Focus starts on Cancel.",
  },
  useWhen: "Irreversible actions: delete, discard, revoke.",
  avoidWhen: "Routine confirmations; overuse trains people to click through.",
})
