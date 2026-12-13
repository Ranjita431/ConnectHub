import { describe, expect, it } from "vitest"
import { signInSchema, signUpSchema } from "./schemas"

describe("signInSchema", () => {
  it("accepts valid sign-in data", () => {
    const result = signInSchema.safeParse({
      email: "alex@example.com",
      password: "securepass123",
      rememberMe: false,
    })

    expect(result.success).toBe(true)
  })

  it("rejects an invalid email address", () => {
    const result = signInSchema.safeParse({
      email: "invalid-email",
      password: "securepass123",
      rememberMe: false,
    })

    expect(result.success).toBe(false)
  })

  it("rejects passwords shorter than eight characters", () => {
    const result = signInSchema.safeParse({
      email: "alex@example.com",
      password: "short",
      rememberMe: false,
    })

    expect(result.success).toBe(false)
  })
})

describe("signUpSchema", () => {
  it("accepts valid sign-up data", () => {
    const result = signUpSchema.safeParse({
      fullName: "Alex Morgan",
      email: "alex@example.com",
      password: "securepass123",
      confirmPassword: "securepass123",
      acceptedTerms: true,
    })

    expect(result.success).toBe(true)
  })

  it("rejects passwords that do not match", () => {
    const result = signUpSchema.safeParse({
      fullName: "Alex Morgan",
      email: "alex@example.com",
      password: "securepass123",
      confirmPassword: "differentpass",
      acceptedTerms: true,
    })

    expect(result.success).toBe(false)
  })

  it("rejects sign-up when terms are not accepted", () => {
    const result = signUpSchema.safeParse({
      fullName: "Alex Morgan",
      email: "alex@example.com",
      password: "securepass123",
      confirmPassword: "securepass123",
      acceptedTerms: false,
    })

    expect(result.success).toBe(false)
  })
})
