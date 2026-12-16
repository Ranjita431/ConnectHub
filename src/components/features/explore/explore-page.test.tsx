import { beforeEach, describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen, within } from "@testing-library/react"
import { DemoPlatformProvider } from "@/lib/demo-platform-state"
import { ExplorePage } from "./explore-page"

const navigationState = vi.hoisted(() => ({
  search: "",
}))

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
  usePathname: () => "/explore",
  useSearchParams: () => new URLSearchParams(navigationState.search),
}))

function renderExplorePage() {
  return render(
    <DemoPlatformProvider>
      <ExplorePage />
    </DemoPlatformProvider>,
  )
}

function openPeopleTab() {
  fireEvent.click(screen.getByRole("tab", { name: /people/i }))
}

describe("ExplorePage filtering", () => {
  beforeEach(() => {
    localStorage.clear()
    navigationState.search = ""
  })

  it("filters people by search query", () => {
    renderExplorePage()
    openPeopleTab()

    fireEvent.change(
      screen.getByRole("searchbox", {
        name: "Search people and communities",
      }),
      { target: { value: "librarian" } },
    )

    expect(screen.getByRole("link", { name: "Noah Williams" }))
      .toBeInTheDocument()
    expect(screen.queryByRole("link", { name: "Avery Brooks" }))
      .not.toBeInTheDocument()
  })

  it("filters people by interest", () => {
    navigationState.search = "interest=Gardening"

    renderExplorePage()
    openPeopleTab()

    expect(screen.getByRole("link", { name: "Avery Brooks" }))
      .toBeInTheDocument()
    expect(screen.queryByRole("link", { name: "Camila Rocha" }))
      .not.toBeInTheDocument()
  })

  it("applies search query and interest filters together", () => {
    navigationState.search = "interest=Cooking"

    renderExplorePage()
    openPeopleTab()

    fireEvent.change(
      screen.getByRole("searchbox", {
        name: "Search people and communities",
      }),
      { target: { value: "community cook" } },
    )

    expect(screen.getByRole("link", { name: "Avery Brooks" }))
      .toBeInTheDocument()
    expect(screen.queryByRole("link", { name: "Noah Williams" }))
      .not.toBeInTheDocument()
  })

  it("shows an empty state when no people match", () => {
    renderExplorePage()
    openPeopleTab()

    fireEvent.change(
      screen.getByRole("searchbox", {
        name: "Search people and communities",
      }),
      { target: { value: "zzznomatch" } },
    )

    const peopleSection = screen.getByRole("region", {
      name: "People with a point of connection",
    })

    expect(
      within(peopleSection).getByText("No people match those filters"),
    ).toBeInTheDocument()
    expect(
      within(peopleSection).queryByRole("link", { name: "Noah Williams" }),
    ).not.toBeInTheDocument()
  })

    it("toggles a gallery like and restores its original state", async () => {
    renderExplorePage()

    const likeButton = screen.getByRole("button", {
      name: "Like In the print studio",
    })

    expect(likeButton).toHaveAttribute("aria-pressed", "false")

    fireEvent.click(likeButton)

    expect(
      screen.getByRole("button", { name: "Unlike In the print studio" }),
    ).toHaveAttribute("aria-pressed", "true")

    fireEvent.click(
      screen.getByRole("button", { name: "Unlike In the print studio" }),
    )

    expect(
      screen.getByRole("button", { name: "Like In the print studio" }),
    ).toHaveAttribute("aria-pressed", "false")
  })
})
