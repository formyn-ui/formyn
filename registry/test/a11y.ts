import axe from "axe-core"
import { expect } from "vitest"

/** Runs axe on a rendered container and fails the test on any violation. */
export async function expectNoA11yViolations(
  container: Element,
  options: { disable?: string[] } = {},
) {
  const rules: Record<string, { enabled: boolean }> = {
    // Color contrast needs real layout and CSS; it is checked in visual tests instead.
    "color-contrast": { enabled: false },
  }
  for (const id of options.disable ?? []) rules[id] = { enabled: false }
  const result = await axe.run(container, { rules })
  const messages = result.violations.map(
    (v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`,
  )
  expect(messages).toEqual([])
}
