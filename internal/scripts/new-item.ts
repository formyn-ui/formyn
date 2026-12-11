// Scaffolds a registry item with every file it needs.
//   pnpm new ui badge
//   pnpm new hook use-scroll-lock
//   pnpm new motion text-reveal text      (motion and block need a category)
//   pnpm new block hero-centered hero
import { existsSync, mkdirSync, writeFileSync } from "node:fs"
import { dirname, join, relative } from "node:path"
import { registryDir, root } from "./lib/items.ts"

const [kind, name, category] = process.argv.slice(2)
const kinds = ["ui", "hook", "lib", "motion", "block"] as const
type Kind = (typeof kinds)[number]

function usage(msg: string): never {
  console.error(`new-item: ${msg}\nUsage: pnpm new <${kinds.join("|")}> <kebab-name> [category]`)
  process.exit(1)
}

if (!kind || !(kinds as readonly string[]).includes(kind)) usage("unknown or missing kind")
if (!name || !/^[a-z][a-z0-9-]*$/.test(name)) usage("name must be kebab-case")
const k = kind as Kind
if ((k === "motion" || k === "block") && !category) usage(`${k} items need a category`)
if (k === "hook" && !name.startsWith("use-")) usage("hook names start with use-")

const folder = {
  ui: join(registryDir, "ui", name),
  hook: join(registryDir, "hooks", name),
  lib: join(registryDir, "lib", name),
  motion: join(registryDir, "motion", category ?? "", name),
  block: join(registryDir, "blocks", category ?? "", name),
}[k]
if (existsSync(folder)) usage(`${relative(root, folder)} already exists`)

const pascal = name.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase())
const camel = pascal.charAt(0).toLowerCase() + pascal.slice(1)
const isCode = k === "hook" || k === "lib"
const ext = isCode ? "ts" : "tsx"
const importPath = {
  ui: `@/components/ui/${name}`,
  hook: `@/hooks/${name}`,
  lib: `@/lib/${name}`,
  motion: `@/components/${name}`,
  block: `@/components/${name}`,
}[k]

const files: Record<string, string> = {}

files[`${name}.${ext}`] = isCode
  ? `/** TODO: describe ${name}. */\nexport function ${k === "hook" ? camel : camel}() {\n  // TODO: implement\n}\n`
  : `import * as React from "react"

import { cn } from "@/lib/utils"

function ${pascal}({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="${name}" className={cn("", className)} {...props} />
}

export { ${pascal} }
`

files[`${name}.meta.ts`] = `import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "${name}",
  kind: "${k}",
  title: "${pascal.replace(/([a-z])([A-Z])/g, "$1 $2")}",
  description: "TODO: one sentence on what ${name} does (10–200 characters).",
  categories: [${category ? `"${category}"` : ""}],
  files: [{ path: "${name}.${ext}" }],
  dependencies: [],
  registryDependencies: [${isCode ? "" : `"utils"`}],
  // original | built-on | adapted | concept. See plan/LICENSING-AND-ATTRIBUTION.md.
  provenance: { tier: "original" },
  a11y: { reducedMotion: "${k === "motion" ? "static" : "none"}", keyboard: true },
  useWhen: "TODO",
  avoidWhen: "TODO",
})
`

files["index.ts"] = `export * from "./${name}"\n`

if (!isCode) {
  files["demos/default.tsx"] = `import { ${pascal} } from "${importPath}"

export default function ${pascal}Demo() {
  return <${pascal}>${pascal}</${pascal}>
}
`
  files["docs.mdx"] = `---
title: ${pascal.replace(/([a-z])([A-Z])/g, "$1 $2")}
description: TODO
---

<Preview name="${name}/default" />

## Installation

<InstallTabs name="${name}" />

## Usage

\`\`\`tsx
import { ${pascal} } from "${importPath}"
\`\`\`

## Accessibility

TODO
`
  files[`${name}.test.tsx`] = `import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { ${pascal} } from "${importPath}"
import { expectNoA11yViolations } from "${relative(folder, join(registryDir, "test/a11y")).split("\\").join("/")}"

describe("${pascal}", () => {
  it("renders", () => {
    const { container } = render(<${pascal}>Hello</${pascal}>)
    expect(container.querySelector('[data-slot="${name}"]')).not.toBeNull()
  })

  it("has no accessibility violations", async () => {
    const { container } = render(<${pascal}>Hello</${pascal}>)
    await expectNoA11yViolations(container)
  })
})
`
}

for (const [file, content] of Object.entries(files)) {
  const path = join(folder, file)
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content)
}

console.log(`new-item: created ${relative(root, folder).split("\\").join("/")}/`)
for (const file of Object.keys(files)) console.log(`  ${file}`)
console.log("Next: fill in the TODOs, then run pnpm registry:check and pnpm test.")
