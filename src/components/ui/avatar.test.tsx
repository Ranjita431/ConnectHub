import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { Avatar } from "./avatar"

describe("Avatar", () => {
  it("renders initials from a two-word name", () => {
    render(<Avatar name="Ranjita Thapa" />)

    expect(screen.getByRole("img", { name: "Ranjita Thapa's avatar" }))
      .toHaveTextContent("RT")
  })

  it("handles extra whitespace in a name", () => {
    render(<Avatar name="  samira   patel  " />)

    expect(screen.getByRole("img"))
      .toHaveTextContent("SP")
  })

  it("renders the initial of a single-word name", () => {
    render(<Avatar name="Maya" />)

    expect(screen.getByRole("img"))
      .toHaveTextContent("M")
  })

  it("renders empty initials for an empty name", () => {
    render(<Avatar name="" />)

    expect(screen.getByRole("img", { name: "'s avatar" }))
      .toBeEmptyDOMElement()
  })
})
