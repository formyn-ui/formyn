import type { ItemMeta } from "./schema.js"
import { shadcnTypeByKind } from "./schema.js"

/** A file as served in registry JSON. */
export interface RegistryFile {
  path: string
  type: string
  content?: string
  target?: string
}

/** One item in shadcn registry-item.json format, plus Formyn metadata under `meta`. */
export interface RegistryItem {
  $schema?: string
  name: string
  type: string
  title: string
  description: string
  categories?: string[]
  dependencies?: string[]
  devDependencies?: string[]
  registryDependencies?: string[]
  files: RegistryFile[]
  cssVars?: {
    theme?: Record<string, string>
    light?: Record<string, string>
    dark?: Record<string, string>
  }
  docs?: string
  meta?: Record<string, unknown>
}

export interface RegistryIndex {
  $schema: string
  name: string
  homepage: string
  items: RegistryItem[]
}

export const ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json"
export const INDEX_SCHEMA = "https://ui.shadcn.com/schema/registry.json"

/** Resolves a registry dependency: a bare Formyn name becomes a full URL. */
export function resolveDependency(dep: string, baseUrl: string, formynNames: Set<string>): string {
  if (/^https?:\/\//.test(dep) || dep.startsWith("@")) return dep
  if (formynNames.has(dep)) return `${baseUrl.replace(/\/$/, "")}/${dep}.json`
  throw new Error(`Unknown registry dependency "${dep}"`)
}

export function toRegistryItem(
  meta: ItemMeta,
  files: RegistryFile[],
  resolve: (dep: string) => string,
): RegistryItem {
  const type = shadcnTypeByKind[meta.kind]
  return {
    $schema: ITEM_SCHEMA,
    name: meta.name,
    type,
    title: meta.title,
    description: meta.description,
    ...(meta.categories.length ? { categories: meta.categories } : {}),
    ...(meta.dependencies.length ? { dependencies: meta.dependencies } : {}),
    ...(meta.devDependencies.length ? { devDependencies: meta.devDependencies } : {}),
    ...(meta.registryDependencies.length
      ? { registryDependencies: meta.registryDependencies.map(resolve) }
      : {}),
    files,
    ...(meta.docs ? { docs: meta.docs } : {}),
    meta: {
      provenance: meta.provenance,
      a11y: meta.a11y,
      ...(meta.useWhen ? { useWhen: meta.useWhen } : {}),
      ...(meta.avoidWhen ? { avoidWhen: meta.avoidWhen } : {}),
    },
  }
}
