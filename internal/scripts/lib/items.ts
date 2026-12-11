import { globSync, readFileSync } from "node:fs"
import { dirname, join, relative, resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { itemMetaSchema, type ItemMeta } from "@formyn/registry-kit"

export const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..")
export const registryDir = join(root, "registry")

export interface LoadedItem {
  meta: ItemMeta
  /** Item folder relative to the repo root, with forward slashes (e.g. "registry/ui/button"). */
  dir: string
  metaPath: string
}

const posix = (p: string) => p.split("\\").join("/")

/** Finds every `*.meta.ts` in registry/, imports it and validates it against the schema. */
export async function loadItems(): Promise<LoadedItem[]> {
  const metaFiles = globSync("**/*.meta.ts", {
    cwd: registryDir,
    exclude: (p) => p.includes("node_modules"),
  }).sort()

  const items: LoadedItem[] = []
  const errors: string[] = []
  for (const file of metaFiles) {
    const metaPath = join(registryDir, file)
    const mod = (await import(pathToFileURL(metaPath).href)) as { default: unknown }
    const parsed = itemMetaSchema.safeParse(mod.default)
    if (!parsed.success) {
      errors.push(
        `${file}:\n${parsed.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n")}`,
      )
      continue
    }
    items.push({ meta: parsed.data, dir: posix(relative(root, dirname(metaPath))), metaPath })
  }
  if (errors.length) throw new Error(`Invalid item metadata:\n${errors.join("\n")}`)

  const seen = new Map<string, string>()
  for (const item of items) {
    const other = seen.get(item.meta.name)
    if (other)
      throw new Error(`Duplicate item name "${item.meta.name}" in ${other} and ${item.dir}`)
    seen.set(item.meta.name, item.dir)
  }
  return items
}

export function readItemFile(item: LoadedItem, path: string): string {
  return readFileSync(join(root, item.dir, path), "utf8")
}
