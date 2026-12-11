import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { Tab, Tabs } from "fumadocs-ui/components/tabs"

import { Code } from "./code"
import { PreviewFrame } from "./preview-frame"
import demos from "~/.generated/demo-files.json"

const root = join(/*turbopackIgnore: true*/ process.cwd(), "../..")

/** `<Preview name="button/default" />` in MDX: the live demo and its source. */
export async function Preview({ name, align }: { name: string; align?: "center" | "start" }) {
  const file = (demos as Record<string, string>)[name]
  const source = file ? await readFile(join(root, file), "utf8") : ""
  return (
    <Tabs items={["Preview", "Code"]} className="my-6 rounded-xl">
      <Tab value="Preview" className="p-0">
        <PreviewFrame name={name} align={align} />
      </Tab>
      <Tab value="Code" className="p-0">
        <Code code={source} title={file?.split("/").slice(-3).join("/")} />
      </Tab>
    </Tabs>
  )
}
