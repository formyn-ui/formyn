import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "select",
  kind: "ui",
  title: "Select",
  description:
    "A dropdown to pick one value. The list grows from its trigger on a frosted surface.",
  categories: ["forms"],
  files: [{ path: "select.tsx" }],
  dependencies: ["radix-ui", "lucide-react"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes:
      "Trigger-anchored scale-in, shorter exit, frosted surface with reduced-transparency and high-contrast fallbacks.",
  },
  a11y: {
    reducedMotion: "crossfade",
    keyboard: true,
    notes: "Full keyboard support and typeahead. Label the trigger.",
  },
  useWhen: "Choosing one option from 5–15.",
  avoidWhen:
    "Very long or searchable lists (use Combobox); mobile-heavy forms (use Native Select).",
})
