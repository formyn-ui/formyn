// Fails when a registry item breaks the rules in plan/LICENSING-AND-ATTRIBUTION.md
// and plan/ARCHITECTURE.md §6.
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { loadItems, readItemFile, root } from "./lib/items.ts"

const items = await loadItems()
const noticesPath = join(root, "THIRD_PARTY_NOTICES.md")
let notices = readFileSync(noticesPath, "utf8")

// --fix rewrites each source's "Used in:" line from the adapted items' metadata.
if (process.argv.includes("--fix")) {
  const bySource = new Map<string, string[]>()
  for (const { meta, dir } of items) {
    if (meta.provenance.tier !== "adapted") continue
    const list = bySource.get(meta.provenance.source) ?? []
    list.push(`\`${dir}\``)
    bySource.set(meta.provenance.source, list)
  }
  for (const [source, dirs] of bySource) {
    const re = new RegExp(
      `(Source: ${source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\r?\\nUsed in: ).*`,
    )
    if (!re.test(notices)) {
      console.error(
        `check-provenance: no notice for ${source}. Add its license to THIRD_PARTY_NOTICES.md first.`,
      )
      process.exit(1)
    }
    notices = notices.replace(re, `$1${dirs.sort().join(", ")}`)
  }
  writeFileSync(noticesPath, notices)
  console.log("check-provenance: updated THIRD_PARTY_NOTICES.md")
}
const problems: string[] = []
const fail = (dir: string, msg: string) => problems.push(`${dir}: ${msg}`)

// Raw color literals are not allowed in shipped component code: use semantic tokens.
const colorLiteral = /#[0-9a-fA-F]{3,8}\b|\boklch\(|\brgba?\(|\bhsla?\(/

for (const item of items) {
  const { meta, dir } = item
  const p = meta.provenance

  for (const f of meta.files) {
    if (!existsSync(join(root, dir, f.path))) fail(dir, `listed file ${f.path} does not exist`)
  }

  if (p.tier === "adapted") {
    for (const f of meta.files) {
      const head = readItemFile(item, f.path).slice(0, 600)
      if (!head.includes(p.source))
        fail(dir, `${f.path} must start with a header naming ${p.source}`)
    }
    if (!notices.includes(`\`${dir}\``))
      fail(dir, "missing from THIRD_PARTY_NOTICES.md (Used in: …)")
  }

  if (p.tier === "concept" && !existsSync(join(root, p.spec))) {
    fail(dir, `clean-room spec ${p.spec} does not exist`)
  }

  if (["ui", "hook", "lib"].includes(meta.kind)) {
    for (const f of meta.files) {
      const code = readItemFile(item, f.path).replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "")
      if (colorLiteral.test(code))
        fail(dir, `${f.path} contains a raw color literal; use semantic tokens`)
    }
  }

  if (meta.kind === "ui") {
    if (!existsSync(join(root, dir, "docs.mdx"))) fail(dir, "ui items need docs.mdx")
    if (!existsSync(join(root, dir, `${meta.name}.test.tsx`)))
      fail(dir, `ui items need ${meta.name}.test.tsx`)
    if (!existsSync(join(root, dir, "demos/default.tsx")))
      fail(dir, "ui items need demos/default.tsx")
  }
}

if (problems.length) {
  console.error(
    `check-provenance: ${problems.length} problem(s)\n${problems.map((p) => `  - ${p}`).join("\n")}`,
  )
  process.exit(1)
}
console.log(`check-provenance: ${items.length} items OK`)
