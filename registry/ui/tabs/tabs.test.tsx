import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import Demo from "./demos/default"
import { expectNoA11yViolations } from "../../test/a11y"

describe("Tabs", () => {
  it("renders the default demo", () => {
    const { container } = render(<Demo />)
    expect(container.querySelector("[data-slot]")).not.toBeNull()
  })

  it("has no accessibility violations", async () => {
    const { container } = render(<Demo />)
    await expectNoA11yViolations(container)
  })

  it("switches panels", async () => {
    render(<Demo />)
    await userEvent.click(screen.getByRole("tab", { name: "Code" }))
    expect(screen.getByRole("tabpanel").textContent).toContain("source")
  })
})

void screen
void userEvent
