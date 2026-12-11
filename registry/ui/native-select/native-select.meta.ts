import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "native-select",
  kind: "ui",
  title: "Native Select",
  description: "A styled native select element. Best on mobile and for simple lists.",
  categories: ["forms"],
  files: [{ path: "native-select.tsx" }],
  dependencies: ["lucide-react"],
  registryDependencies: ["utils"],
  provenance: { tier: "original" },
  a11y: {
    reducedMotion: "none",
    keyboard: true,
    notes: "Uses the browser's native select, so assistive tech support is complete.",
  },
  useWhen: "Mobile forms, long simple lists, country pickers.",
  avoidWhen: "Options that need icons or rich content.",
})
