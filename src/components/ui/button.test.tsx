import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { Button } from "./button"

describe("Button", () => {
  it.each([
    "default",
    "outline",
    "secondary",
    "ghost",
    "destructive",
    "link",
  ] as const)("renders the %s variant", (variant) => {
    render(<Button variant={variant}>Continue</Button>)

    expect(screen.getByRole("button", { name: "Continue" })).toHaveAttribute(
      "data-variant",
      variant,
    )
  })

  it("uses the default size when no size is provided", () => {
    render(<Button>Continue</Button>)

    expect(screen.getByRole("button", { name: "Continue" })).toHaveAttribute(
      "data-size",
      "default",
    )
  })

  it("supports custom sizes", () => {
    render(<Button size="lg">Learn more</Button>)

    expect(screen.getByRole("button", { name: "Learn more" })).toHaveAttribute(
      "data-size",
      "lg",
    )
  })

  it("does not call its click handler when disabled", () => {
    const handleClick = vi.fn()

    render(
      <Button disabled onClick={handleClick}>
        Submit
      </Button>,
    )

    const button = screen.getByRole("button", { name: "Submit" })

    expect(button).toBeDisabled()

    fireEvent.click(button)

    expect(handleClick).not.toHaveBeenCalled()
  })
})
