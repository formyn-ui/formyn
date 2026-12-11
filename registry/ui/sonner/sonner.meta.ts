import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "sonner",
  kind: "ui",
  title: "Toast",
  description: "Stacking toasts powered by sonner, on a frosted surface with tone icons.",
  categories: ["feedback"],
  files: [{ path: "sonner.tsx" }],
  dependencies: ["sonner", "lucide-react"],
  registryDependencies: ["utils"],
  provenance: { tier: "built-on", libraries: ["sonner"] },
  a11y: {
    reducedMotion: "reduced",
    keyboard: true,
    notes:
      "Toasts are announced politely. Don't put the only copy of important information or actions in a toast.",
  },
  useWhen: "Brief confirmations: saved, copied, sent.",
  avoidWhen: "Errors that need action (use Alert or Dialog).",
})
