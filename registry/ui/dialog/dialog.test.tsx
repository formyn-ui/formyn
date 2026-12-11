import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import Demo from "./demos/default"
import { expectNoA11yViolations } from "../../test/a11y"

describe("Dialog", () => {
  it("renders the default demo", () => {
    const { container } = render(<Demo />)
    expect(container.querySelector("[data-slot]")).not.toBeNull()
  })

  it("has no accessibility violations", async () => {
    const { container } = render(<Demo />)
    await expectNoA11yViolations(container)
  })

  it("opens and closes with the keyboard", async () => {
    render(<Demo />)
    await userEvent.click(screen.getByRole("button", { name: "Edit profile" }))
    expect(screen.getByRole("dialog")).toBeTruthy()
    await userEvent.keyboard("{Escape}")
    expect(screen.queryByRole("dialog")).toBeNull()
  })
})

void screen
void userEvent
