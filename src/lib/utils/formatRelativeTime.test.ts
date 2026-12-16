import { describe, expect, it } from "vitest"
import { formatRelativeTime } from "./formatRelativeTime"

describe("formatRelativeTime", () => {
  const now = new Date("2026-12-13T12:00:00.000Z")

  it("formats seconds ago", () => {
    const date = new Date(now.getTime() - 30_000)

    expect(formatRelativeTime(date, now)).toBe("30 seconds ago")
  })

  it("formats minutes ago", () => {
    const date = new Date(now.getTime() - 5 * 60_000)

    expect(formatRelativeTime(date, now)).toBe("5 minutes ago")
  })

  it("formats hours ago", () => {
    const date = new Date(now.getTime() - 2 * 3_600_000)

    expect(formatRelativeTime(date, now)).toBe("2 hours ago")
  })

  it("formats yesterday", () => {
    const date = new Date(now.getTime() - 86_400_000)

    expect(formatRelativeTime(date, now)).toBe("yesterday")
  })

  it("formats future dates", () => {
    const date = new Date(now.getTime() + 3_600_000)

    expect(formatRelativeTime(date, now)).toBe("in 1 hour")
  })

  it("accepts a valid date string", () => {
    const date = new Date(now.getTime() - 60_000).toISOString()

    expect(formatRelativeTime(date, now)).toBe("1 minute ago")
  })

  it("returns a fallback for an invalid date", () => {
    expect(formatRelativeTime("not-a-date", now)).toBe("Unknown time")
  })

  it("returns a fallback for an invalid reference date", () => {
    expect(
      formatRelativeTime(now, new Date("invalid")),
    ).toBe("Unknown time")
  })

  it("formats the current time", () => {
    expect(formatRelativeTime(now, now)).toBe("now")
  })
})
