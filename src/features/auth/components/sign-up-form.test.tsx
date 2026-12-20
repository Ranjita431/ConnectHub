import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import SignUpForm from "./sign-up-form"

const { push } = vi.hoisted(() => ({
  push: vi.fn(),
}))

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}))

describe("SignUpForm", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("renders all sign-up fields", () => {
    render(<SignUpForm />)

    expect(screen.getByLabelText("Full name")).toBeInTheDocument()
    expect(screen.getByLabelText("Email address")).toBeInTheDocument()
    expect(screen.getByLabelText("Password")).toBeInTheDocument()
    expect(screen.getByLabelText("Confirm password")).toBeInTheDocument()
    expect(screen.getByLabelText(/I agree to the/i)).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: /create account/i }),
    ).toBeInTheDocument()
  })

  it("shows validation errors when submitted empty", async () => {
    const user = userEvent.setup()
    render(<SignUpForm />)

    await user.click(screen.getByRole("button", { name: /create account/i }))

    expect(
      await screen.findByText("Name must contain at least 2 characters."),
    ).toBeInTheDocument()
    expect(
      await screen.findByText("Please enter a valid email address."),
    ).toBeInTheDocument()
    expect(
      await screen.findByText("Password must contain at least 8 characters."),
    ).toBeInTheDocument()
    expect(
      await screen.findByText("You must accept the terms and conditions."),
    ).toBeInTheDocument()

    expect(push).not.toHaveBeenCalled()
  })

  it("shows an error when passwords do not match", async () => {
    const user = userEvent.setup()
    render(<SignUpForm />)

    await user.type(screen.getByLabelText("Full name"), "Alex Morgan")
    await user.type(screen.getByLabelText("Email address"), "alex@example.com")
    await user.type(screen.getByLabelText("Password"), "securepass123")
    await user.type(screen.getByLabelText("Confirm password"), "differentpass")
    await user.click(screen.getByLabelText(/I agree to the/i))
    await user.click(screen.getByRole("button", { name: /create account/i }))

    expect(
      await screen.findByText("Passwords do not match."),
    ).toBeInTheDocument()

    expect(push).not.toHaveBeenCalled()
  })

  it("toggles both password visibility controls", async () => {
    const user = userEvent.setup()
    render(<SignUpForm />)

    const password = screen.getByLabelText("Password")
    const confirmPassword = screen.getByLabelText("Confirm password")

    expect(password).toHaveAttribute("type", "password")
    expect(confirmPassword).toHaveAttribute("type", "password")

    await user.click(screen.getByRole("button", { name: "Show password" }))
    await user.click(
      screen.getByRole("button", { name: "Show confirm password" }),
    )

    expect(password).toHaveAttribute("type", "text")
    expect(confirmPassword).toHaveAttribute("type", "text")

    expect(
      screen.getByRole("button", { name: "Hide password" }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Hide confirm password" }),
    ).toBeInTheDocument()
  })

  it("navigates to sign-in after valid submission", async () => {
    const user = userEvent.setup()

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          success: true,
          message: "Account created successfully.",
        }),
      }),
    )

    render(<SignUpForm />)

    await user.type(screen.getByLabelText("Full name"), "Alex Morgan")
    await user.type(screen.getByLabelText("Email address"), "alex@example.com")
    await user.type(screen.getByLabelText("Password"), "securepass123")
    await user.type(screen.getByLabelText("Confirm password"), "securepass123")
    await user.click(screen.getByLabelText(/I agree to the/i))
    await user.click(screen.getByRole("button", { name: /create account/i }))

    await waitFor(() => {
      expect(push).toHaveBeenCalledWith("/sign-in?registered=true")
    })

    expect(fetch).toHaveBeenCalledWith(
      "/api/auth/sign-up",
      expect.objectContaining({ method: "POST" }),
    )
  })
})
