import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "combobox",
  kind: "ui",
  title: "Combobox",
  description: "A searchable select built from Popover and Command.",
  categories: ["forms"],
  files: [{ path: "combobox.tsx" }],
  dependencies: ["cmdk", "lucide-react", "radix-ui"],
  registryDependencies: ["utils", "button", "command", "popover"],
  provenance: { tier: "original" },
  a11y: {
    reducedMotion: "crossfade",
    keyboard: true,
    notes:
      "The trigger has role=combobox and aria-expanded. Give it an aria-label or a visible label.",
  },
  useWhen: "Long lists where people know what they're looking for.",
  avoidWhen: "Under ~7 options (use Select or Radio Group).",
})
