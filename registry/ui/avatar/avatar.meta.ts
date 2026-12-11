import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "avatar",
  kind: "ui",
  title: "Avatar",
  description: "An image with a fallback, fading in on load. Group them with overlapping rings.",
  categories: ["display"],
  files: [{ path: "avatar.tsx" }],
  dependencies: ["radix-ui"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Restyled to Formyn tokens and motion rules.",
  },
  a11y: {
    reducedMotion: "static",
    keyboard: true,
    notes: "Pass alt to AvatarImage. Fallback initials are read as text.",
  },
  useWhen: "People, teams, accounts.",
  avoidWhen: "Decorative icons (use an icon).",
})
