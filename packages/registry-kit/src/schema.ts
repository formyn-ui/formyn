import { z } from "zod"

/** Item kinds Formyn authors. Each maps to a shadcn registry type. */
export const itemKinds = ["ui", "motion", "block", "page", "hook", "lib", "theme"] as const
export type ItemKind = (typeof itemKinds)[number]

export const shadcnTypeByKind: Record<ItemKind, string> = {
  ui: "registry:ui",
  motion: "registry:component",
  block: "registry:block",
  page: "registry:page",
  hook: "registry:hook",
  lib: "registry:lib",
  theme: "registry:theme",
}

/**
 * Where an item's code came from. See plan/LICENSING-AND-ATTRIBUTION.md.
 * - original: written from scratch
 * - built-on: uses libraries as npm dependencies only
 * - adapted: starts from MIT/Apache code (notice kept in file header + THIRD_PARTY_NOTICES.md)
 * - concept: clean-room implementation of a common idea, from a spec in specs/
 */
export const provenanceSchema = z.discriminatedUnion("tier", [
  z.object({ tier: z.literal("original") }),
  z.object({ tier: z.literal("built-on"), libraries: z.array(z.string()).min(1) }),
  z.object({
    tier: z.literal("adapted"),
    source: z.string().url(),
    license: z.enum(["MIT", "Apache-2.0"]),
    notes: z.string().optional(),
  }),
  z.object({ tier: z.literal("concept"), spec: z.string().regex(/^specs\/.+\.md$/) }),
])
export type Provenance = z.infer<typeof provenanceSchema>

export const a11ySchema = z.object({
  /** What happens under prefers-reduced-motion. "none" = the item has no motion. */
  reducedMotion: z.enum(["none", "static", "crossfade", "reduced"]),
  keyboard: z.boolean(),
  notes: z.string().optional(),
})

export const fileSchema = z.object({
  /** Path relative to the item folder, e.g. "button.tsx". */
  path: z.string().regex(/^[\w./-]+\.(tsx?|css|json|mdx?)$/),
  /** Override the shadcn file type. Defaults to the item's type. */
  type: z.string().startsWith("registry:").optional(),
  /** Optional install target (only for pages/files). */
  target: z.string().optional(),
})

const name = z.string().regex(/^[a-z][a-z0-9-]*$/, "kebab-case")

export const itemMetaSchema = z.object({
  name,
  kind: z.enum(itemKinds),
  title: z.string().min(1),
  description: z.string().min(10).max(200),
  categories: z.array(z.string()).default([]),
  files: z.array(fileSchema).min(1),
  /** npm packages the user's project needs. */
  dependencies: z.array(z.string()).default([]),
  devDependencies: z.array(z.string()).default([]),
  /** Other Formyn items (by name) or full registry URLs. */
  registryDependencies: z.array(z.string()).default([]),
  provenance: provenanceSchema,
  a11y: a11ySchema,
  /** Guidance for AI agents (MCP and skills). */
  useWhen: z.string().optional(),
  avoidWhen: z.string().optional(),
  docs: z.string().optional(),
})

export type ItemMetaInput = z.input<typeof itemMetaSchema>
export type ItemMeta = z.output<typeof itemMetaSchema>

/** Typed helper for `*.meta.ts` files. Validation happens in the build. */
export function defineItem(meta: ItemMetaInput): ItemMetaInput {
  return meta
}
