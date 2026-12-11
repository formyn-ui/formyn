import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "field",
  kind: "ui",
  title: "Field",
  description: "Groups a label, control, description and error message into one accessible unit.",
  categories: ["forms"],
  files: [{ path: "field.tsx" }],
  dependencies: [],
  registryDependencies: ["utils"],
  provenance: { tier: "original" },
  a11y: {
    reducedMotion: "none",
    keyboard: true,
    notes:
      "Connect description and error with aria-describedby (useFieldIds gives stable ids). Errors use role=alert.",
  },
  useWhen: "Any labelled form control with help text or validation.",
  avoidWhen: "",
})
