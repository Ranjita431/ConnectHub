import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { Input } from "./input"

describe("Input", () => {
  it("connects its label to the input", () => {
    render(
      <>
        <label htmlFor="email">Email address</label>
        <Input id="email" type="email" />
      </>,
    )

    expect(screen.getByLabelText("Email address")).toHaveAttribute(
      "id",
      "email",
    )
  })

  it("sets aria-invalid and references its error message", () => {
    render(
      <>
        <label htmlFor="email">Email address</label>
        <Input
          id="email"
          type="email"
          aria-invalid="true"
          aria-describedby="email-error"
        />
        <p id="email-error">Please enter a valid email address.</p>
      </>,
    )

    const input = screen.getByRole("textbox", { name: "Email address" })

    expect(input).toHaveAttribute("aria-invalid", "true")
    expect(input).toHaveAttribute("aria-describedby", "email-error")
    expect(document.getElementById("email-error")).toHaveTextContent(
      "Please enter a valid email address.",
    )
  })
})
