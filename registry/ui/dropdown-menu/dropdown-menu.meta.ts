import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "dropdown-menu",
  kind: "ui",
  title: "Dropdown Menu",
  description:
    "A menu of actions opened from a button, with submenus, checkable items and shortcuts.",
  categories: ["overlays", "navigation"],
  files: [{ path: "dropdown-menu.tsx" }],
  dependencies: ["radix-ui", "lucide-react"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Restyled to Formyn tokens and motion rules.",
  },
  a11y: {
    reducedMotion: "crossfade",
    keyboard: true,
    notes: "Arrow keys move, typeahead jumps, Escape closes. Items highlight instantly.",
  },
  useWhen: "Action menus, account menus, overflow (…) menus.",
  avoidWhen: "Navigation between pages (use links); selecting a form value (use Select).",
})
