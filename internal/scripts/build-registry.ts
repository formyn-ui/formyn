// Builds the shadcn-compatible registry from registry/**/*.meta.ts.
// Output: apps/www/public/r/{name}.json and apps/www/public/r/registry.json
//
//   pnpm registry:build                         (URLs point to https://formyn.dev/r)
//   FORMYN_REGISTRY_URL=http://localhost:4400/r pnpm registry:build
import { mkdirSync, rmSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import {
  INDEX_SCHEMA,
  ITEM_SCHEMA,
  resolveDependency,
  shadcnTypeByKind,
  toRegistryItem,
  type RegistryIndex,
  type RegistryItem,
} from "@formyn/registry-kit"
import { cssVars, presets } from "@formyn/tokens"
import { loadItems, readItemFile, root } from "./lib/items.ts"

const baseUrl = (process.env.FORMYN_REGISTRY_URL ?? "https://formyn.dev/r").replace(/\/$/, "")
const outDir = join(root, "apps/www/public/r")

const items = await loadItems()

// Theme items are generated from @formyn/tokens, the single source of color values.
const themeItems: RegistryItem[] = presets.map((p) => ({
  $schema: ITEM_SCHEMA,
  name: `theme-${p.name}`,
  type: shadcnTypeByKind.theme,
  title: `${p.label} theme`,
  description: `Formyn ${p.label.toLowerCase()} preset: semantic color tokens for light and dark mode.`,
  categories: ["themes"],
  files: [],
  cssVars: cssVars(p.name),
  meta: { provenance: { tier: "original" }, a11y: { reducedMotion: "none", keyboard: true } },
}))

// The shadcn CLI keeps any folders after the type segment ("ui/", "hooks/", �), so files are
// served flat (registry/formyn/ui/button.tsx) to install as components/ui/button.tsx.
// Blocks and pages keep their own folder.
const typeFolder: Record<string, string> = {
  ui: "ui",
  motion: "components",
  hook: "hooks",
  lib: "lib",
  block: "blocks",
  page: "pages",
  theme: "themes",
}
function servedPath(kind: string, name: string, file: string) {
  const nested = kind === "block" || kind === "page"
  return `registry/formyn/${typeFolder[kind]}/${nested ? `${name}/` : ""}${file}`
}

const names = new Set([...items.map((i) => i.meta.name), ...themeItems.map((t) => t.name)])
const resolve = (dep: string) => resolveDependency(dep, baseUrl, names)

const built: RegistryItem[] = items.map((item) =>
  toRegistryItem(
    item.meta,
    item.meta.files.map((f) => ({
      path: servedPath(item.meta.kind, item.meta.name, f.path),
      type: f.type ?? shadcnTypeByKind[item.meta.kind],
      content: readItemFile(item, f.path),
      ...(f.target ? { target: f.target } : {}),
    })),
    resolve,
  ),
)

const all = [...built, ...themeItems]

rmSync(outDir, { recursive: true, force: true })
mkdirSync(outDir, { recursive: true })
for (const item of all) {
  writeFileSync(join(outDir, `${item.name}.json`), JSON.stringify(item, null, 2) + "\n")
}

const index: RegistryIndex = {
  $schema: INDEX_SCHEMA,
  name: "formyn",
  homepage: "https://formyn.dev",
  // The index lists items without file contents, as the shadcn registry format expects.
  items: all.map(({ $schema: _schema, files, ...rest }) => ({
    ...rest,
    files: files.map(({ content: _content, ...f }) => f),
  })),
}
writeFileSync(join(outDir, "registry.json"), JSON.stringify(index, null, 2) + "\n")

console.log(
  `registry: built ${all.length} items (${built.length} from registry/, ${themeItems.length} themes) → apps/www/public/r`,
)
console.log(`registry: dependency base URL ${baseUrl}`)
