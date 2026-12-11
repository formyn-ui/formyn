import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { Tab, Tabs } from "fumadocs-ui/components/tabs"

import { registryUrl } from "~/lib/shared"
import { Code } from "./code"

const root = join(/*turbopackIgnore: true*/ process.cwd(), "../..")

/** `<InstallTabs name="button" />`: shadcn CLI per package manager, plus manual copy. */
export async function InstallTabs({ name }: { name: string }) {
  const url = `${registryUrl}/${name}.json`
  let manual: { path: string; content: string }[] = []
  let deps: string[] = []
  try {
    const item = JSON.parse(await readFile(join(root, "apps/www/public/r", `${name}.json`), "utf8"))
    manual = item.files ?? []
    deps = item.dependencies ?? []
  } catch {
    // Registry not built yet: run `pnpm registry:build`.
  }

  return (
    <Tabs items={["pnpm", "npm", "bun", "Manual"]} className="my-6">
      <Tab value="pnpm">
        <Code lang="bash" code={`pnpm dlx shadcn@latest add ${url}`} />
      </Tab>
      <Tab value="npm">
        <Code lang="bash" code={`npx shadcn@latest add ${url}`} />
      </Tab>
      <Tab value="bun">
        <Code lang="bash" code={`bunx --bun shadcn@latest add ${url}`} />
      </Tab>
      <Tab value="Manual" className="flex flex-col gap-4">
        {deps.length > 0 && (
          <Code lang="bash" code={`pnpm add ${deps.join(" ")}`} title="Install dependencies" />
        )}
        {manual.map((f) => (
          <Code key={f.path} code={f.content} title={`components/ui/${f.path.split("/").at(-1)}`} />
        ))}
      </Tab>
    </Tabs>
  )
}
