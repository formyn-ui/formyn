import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Button } from "@/components/ui/button"
import { expectNoA11yViolations } from "../../test/a11y"

describe("Button", () => {
  it("renders a button with default variant and size", () => {
    render(<Button>Save</Button>)
    const button = screen.getByRole("button", { name: "Save" })
    expect(button).toHaveProperty("type", "submit")
    expect(button.dataset.variant).toBe("default")
    expect(button.dataset.size).toBe("default")
  })

  it("fires onClick", async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Go</Button>)
    await userEvent.click(screen.getByRole("button"))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it("blocks clicks and sets aria-busy while loading", async () => {
    const onClick = vi.fn()
    render(
      <Button loading onClick={onClick}>
        Saving
      </Button>,
    )
    const button = screen.getByRole("button")
    expect(button.getAttribute("aria-busy")).toBe("true")
    expect(button).toHaveProperty("disabled", true)
    await userEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it("renders the child element with asChild", () => {
    render(
      <Button asChild variant="outline">
        <a href="/docs">Docs</a>
      </Button>,
    )
    const link = screen.getByRole("link", { name: "Docs" })
    expect(link.dataset.variant).toBe("outline")
  })

  it("has no accessibility violations", async () => {
    const { container } = render(
      <div>
        <Button>Default</Button>
        <Button variant="outline" size="icon" aria-label="Add">
          +
        </Button>
        <Button loading>Saving</Button>
      </div>,
    )
    await expectNoA11yViolations(container)
  })
})
