import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "button",
  kind: "ui",
  title: "Button",
  description:
    "Triggers an action. Six variants, six sizes, a loading state and asChild for links.",
  categories: ["actions"],
  files: [{ path: "button.tsx" }],
  dependencies: ["radix-ui", "class-variance-authority"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Added loading state, press feedback and reduced-motion handling.",
  },
  a11y: {
    reducedMotion: "reduced",
    keyboard: true,
    notes:
      "Native <button>. Loading sets aria-busy and disables the button. Icon-only buttons need aria-label.",
  },
  useWhen: "Any action: submitting forms, opening dialogs, primary and secondary calls to action.",
  avoidWhen: "Navigation between pages without an action: use a link (or Button asChild with <a>).",
})
