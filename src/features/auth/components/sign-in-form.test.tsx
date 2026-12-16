import { beforeEach, describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import SignInForm from "./sign-in-form"

const { push } = vi.hoisted(() => ({
  push: vi.fn(),
}))

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  useSearchParams: () => new URLSearchParams(),
}))

describe("SignInForm", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders the sign-in form fields", () => {
    render(<SignInForm />)

    expect(screen.getByLabelText("Email address")).toBeInTheDocument()
    expect(screen.getByLabelText("Password")).toBeInTheDocument()
    expect(screen.getByLabelText("Remember me")).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: /sign in/i }),
    ).toBeInTheDocument()
  })

  it("shows validation errors when submitted empty", async () => {
    const user = userEvent.setup()
    render(<SignInForm />)

    await user.click(screen.getByRole("button", { name: /sign in/i }))

    expect(
      await screen.findByText("Please enter a valid email address."),
    ).toBeInTheDocument()
    expect(
      await screen.findByText("Password must contain at least 8 characters."),
    ).toBeInTheDocument()
    expect(push).not.toHaveBeenCalled()
  })

  it("toggles password visibility in both directions", async () => {
    const user = userEvent.setup()
    render(<SignInForm />)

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

  it("navigates to home after valid submission", async () => {
    const user = userEvent.setup()
    render(<SignInForm />)

    await user.type(screen.getByLabelText("Email address"), "alex@example.com")
    await user.type(screen.getByLabelText("Password"), "securepass123")
    await user.click(screen.getByRole("button", { name: /sign in/i }))

    expect(push).toHaveBeenCalledWith("/home")
  })
})
