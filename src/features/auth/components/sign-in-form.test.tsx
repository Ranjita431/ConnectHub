import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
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
    vi.stubGlobal("fetch", vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("renders the sign-in form fields", () => {
    render(<SignInForm />)

    expect(screen.getByLabelText("Email address")).toBeInTheDocument()
    expect(screen.getByLabelText("Password")).toBeInTheDocument()
    expect(screen.getByLabelText("Remember me")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /sign in/i })).toBeInTheDocument()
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
    expect(fetch).not.toHaveBeenCalled()
    expect(push).not.toHaveBeenCalled()
  })

  it("toggles password visibility in both directions", async () => {
    const user = userEvent.setup()
    render(<SignInForm />)

    const password = screen.getByLabelText("Password")

    expect(password).toHaveAttribute("type", "password")

    await user.click(screen.getByRole("button", { name: "Show password" }))
    expect(password).toHaveAttribute("type", "text")

    await user.click(screen.getByRole("button", { name: "Hide password" }))
    expect(password).toHaveAttribute("type", "password")
  })

  it("sends credentials to the API and navigates after successful sign-in", async () => {
    const user = userEvent.setup()

    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({
        success: true,
        message: "Sign-in successful.",
      }),
    } as Response)

    render(<SignInForm />)

    await user.type(screen.getByLabelText("Email address"), "alex@example.com")
    await user.type(screen.getByLabelText("Password"), "securepass123")
    await user.click(screen.getByRole("button", { name: /sign in/i }))

    await waitFor(() => {
      expect(push).toHaveBeenCalledWith("/home")
    })

    expect(fetch).toHaveBeenCalledWith(
      "/api/auth/sign-in",
      expect.objectContaining({ method: "POST" }),
    )
  })

  it("displays an error when the API rejects the credentials", async () => {
    const user = userEvent.setup()

    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      json: async () => ({
        success: false,
        message: "Invalid email or password.",
      }),
    } as Response)

    render(<SignInForm />)

    await user.type(screen.getByLabelText("Email address"), "alex@example.com")
    await user.type(screen.getByLabelText("Password"), "wrongpass123")
    await user.click(screen.getByRole("button", { name: /sign in/i }))

    expect(
      await screen.findByText("Invalid email or password."),
    ).toBeInTheDocument()
    expect(push).not.toHaveBeenCalled()
  })

  it("displays an error when the network request fails", async () => {
    const user = userEvent.setup()

    vi.mocked(fetch).mockRejectedValueOnce(new Error("Network error"))

    render(<SignInForm />)

    await user.type(screen.getByLabelText("Email address"), "alex@example.com")
    await user.type(screen.getByLabelText("Password"), "securepass123")
    await user.click(screen.getByRole("button", { name: /sign in/i }))

    expect(
      await screen.findByText(
        "Unable to connect to the server. Please try again.",
      ),
    ).toBeInTheDocument()

    expect(push).not.toHaveBeenCalled()
  })
})
