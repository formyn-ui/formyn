import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import Demo from "./demos/default"
import { expectNoA11yViolations } from "../../test/a11y"

describe("Accordion", () => {
  it("renders the default demo", () => {
    const { container } = render(<Demo />)
    expect(container.querySelector("[data-slot]")).not.toBeNull()
  })

  it("has no accessibility violations", async () => {
    const { container } = render(<Demo />)
    await expectNoA11yViolations(container)
  })

  it("toggles a section", async () => {
    render(<Demo />)
    const trigger = screen.getByRole("button", { name: "Can I change the styles?" })
    await userEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
  })
})

void screen
void userEvent
