import { describe, expect, it } from "vitest"
import { initials } from "./initials"

describe("initials", () => {
  it("returns initials from a two-word name", () => {
    expect(initials("Ranjita Thapa")).toBe("RT")
  })

  it("handles extra whitespace", () => {
    expect(initials("  samira   patel  ")).toBe("SP")
  })

  it("returns the initial of a single-word name", () => {
    expect(initials("Maya")).toBe("M")
  })

  it("returns an empty string for an empty name", () => {
    expect(initials("")).toBe("")
  })

  it("handles a whitespace-only name", () => {
    expect(initials("   ")).toBe("")
  })
})

