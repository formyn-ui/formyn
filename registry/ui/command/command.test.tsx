import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import Demo from "./demos/default"
import { expectNoA11yViolations } from "../../test/a11y"

describe("Command", () => {
  it("renders the default demo", () => {
    const { container } = render(<Demo />)
    expect(container.querySelector("[data-slot]")).not.toBeNull()
  })

  it("has no accessibility violations", async () => {
    const { container } = render(<Demo />)
    // cmdk wraps options in a sizer element inside the listbox, which axe reports as
    // aria-required-children. Screen readers still announce options correctly (cmdk upstream behavior).
    await expectNoA11yViolations(container, { disable: ["aria-required-children"] })
  })
})

void screen
void userEvent
