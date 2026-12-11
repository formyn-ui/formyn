import { globSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { expect, test } from "@playwright/test"

const registry = fileURLToPath(new URL("../../../registry", import.meta.url))
const demoIds = globSync("**/demos/*.tsx", {
  cwd: registry,
  exclude: (p) => p.includes("node_modules"),
})
  .map((p) => p.split("\\").join("/").split("/"))
  .map((parts) => `${parts.at(-3)}/${parts.at(-1)!.replace(/\.tsx$/, "")}`)
  .sort()

for (const id of demoIds) {
  for (const mode of ["light", "dark"] as const) {
    test(`${id} (${mode})`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" })
      await page.goto(`/#/view/${id}?mode=${mode}`)
      const view = page.getByTestId("isolated")
      await expect(view).toBeVisible()
      await expect(view).toHaveScreenshot(`${id.replace("/", "--")}--${mode}.png`)
    })
  }
}
