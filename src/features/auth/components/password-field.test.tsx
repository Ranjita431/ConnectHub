import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { useForm } from "react-hook-form"
import PasswordField from "./password-field"

function PasswordFieldHarness({
  error,
  hint,
}: {
  error?: string
  hint?: string
}) {
  const { register } = useForm<{ password: string }>()

  return (
    <PasswordField
      id="password"
      label="Password"
      autoComplete="new-password"
      placeholder="Create a password"
      registration={register("password")}
      error={error}
      hint={hint}
    />
  )
}

describe("PasswordField", () => {
  it("starts hidden and toggles visibility in both directions", async () => {
    const user = userEvent.setup()
    render(<PasswordFieldHarness />)

    const password = screen.getByLabelText("Password")

    expect(password).toHaveAttribute("type", "password")

    await user.click(screen.getByRole("button", { name: "Show password" }))

    expect(password).toHaveAttribute("type", "text")
    expect(
      screen.getByRole("button", { name: "Hide password" }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Hide password" }))

    expect(password).toHaveAttribute("type", "password")
    expect(
      screen.getByRole("button", { name: "Show password" }),
    ).toBeInTheDocument()
  })

  it("associates validation errors with the password input", () => {
    render(<PasswordFieldHarness error="Password is required." />)

    const password = screen.getByLabelText("Password")

    expect(password).toHaveAttribute("aria-invalid", "true")
    expect(password).toHaveAttribute("aria-describedby", "password-error")
    expect(screen.getByRole("alert")).toHaveTextContent("Password is required.")
  })

  it("associates the hint with the password input when there is no error", () => {
    render(<PasswordFieldHarness hint="Use at least 8 characters." />)

    const password = screen.getByLabelText("Password")

    expect(password).toHaveAttribute("aria-invalid", "false")
    expect(password).toHaveAttribute("aria-describedby", "password-hint")
    expect(screen.getByText("Use at least 8 characters.")).toBeInTheDocument()
  })
})
