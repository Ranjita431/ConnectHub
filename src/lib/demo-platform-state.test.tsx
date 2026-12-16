import { beforeEach, describe, expect, it } from "vitest"
import { act, renderHook, waitFor } from "@testing-library/react"
import type { ReactNode } from "react"
import {
  DemoPlatformProvider,
  useDemoPlatform,
} from "./demo-platform-state"

const STORAGE_KEY = "connecthub-demo-state"

function createWrapper() {
  return function Wrapper({ children }: { children: ReactNode }) {
    return <DemoPlatformProvider>{children}</DemoPlatformProvider>
  }
}

describe("DemoPlatformProvider", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it("provides the initial demo state when storage is empty", () => {
    const { result } = renderHook(() => useDemoPlatform(), {
      wrapper: createWrapper(),
    })

    expect(result.current.state.profile.name).toBe("Alex Morgan")
    expect(result.current.state.connectedPersonIds).toContain("jordan-lee")
  })

  it("restores valid saved data from localStorage", async () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        profile: { name: "Restored User" },
        connectedPersonIds: ["samira-patel"],
      }),
    )

    const { result } = renderHook(() => useDemoPlatform(), {
      wrapper: createWrapper(),
    })

    await waitFor(() => {
      expect(result.current.state.profile.name).toBe("Restored User")
      expect(result.current.state.connectedPersonIds).toEqual([
        "samira-patel",
      ])
    })
  })

  it("falls back to the initial state when stored JSON is corrupted", async () => {
    window.localStorage.setItem(STORAGE_KEY, "{invalid-json")

    const { result } = renderHook(() => useDemoPlatform(), {
      wrapper: createWrapper(),
    })

    await waitFor(() => {
      const storedState = window.localStorage.getItem(STORAGE_KEY)

      expect(storedState).not.toBeNull()

      const parsedState = JSON.parse(storedState ?? "{}") as {
        profile: { name: string }
      }

      expect(parsedState.profile.name).toBe("Alex Morgan")
    })

    expect(result.current.state.profile.name).toBe("Alex Morgan")
  })

  it("adds a connection request", () => {
    const { result } = renderHook(() => useDemoPlatform(), {
      wrapper: createWrapper(),
    })

    act(() => {
      result.current.actions.requestConnection("new-person")
    })

    expect(result.current.state.sentRequestIds).toContain("new-person")
  })

  it("accepts a received connection request", () => {
    const { result } = renderHook(() => useDemoPlatform(), {
      wrapper: createWrapper(),
    })

    act(() => {
      result.current.actions.acceptConnection("samira-patel")
    })

    expect(result.current.state.receivedRequestIds).not.toContain(
      "samira-patel",
    )
    expect(result.current.state.connectedPersonIds).toContain("samira-patel")
  })

  it("declines a received connection request", () => {
    const { result } = renderHook(() => useDemoPlatform(), {
      wrapper: createWrapper(),
    })

    act(() => {
      result.current.actions.declineConnection("samira-patel")
    })

    expect(result.current.state.receivedRequestIds).not.toContain(
      "samira-patel",
    )
    expect(result.current.state.connectedPersonIds).not.toContain(
      "samira-patel",
    )
  })

  it("cancels a sent connection request", () => {
    const { result } = renderHook(() => useDemoPlatform(), {
      wrapper: createWrapper(),
    })

    act(() => {
      result.current.actions.cancelConnectionRequest("noa-williams")
    })

    expect(result.current.state.sentRequestIds).not.toContain("noa-williams")
  })

  it("removes an existing connection", () => {
    const { result } = renderHook(() => useDemoPlatform(), {
      wrapper: createWrapper(),
    })

    act(() => {
      result.current.actions.removeConnection("jordan-lee")
    })

    expect(result.current.state.connectedPersonIds).not.toContain("jordan-lee")
  })


  it("toggles a social post like twice and restores its original state", () => {
    const { result } = renderHook(() => useDemoPlatform(), {
      wrapper: createWrapper(),
    })

    const post = result.current.state.socialPosts[0]

    expect(post).toBeDefined()

    if (!post) {
      throw new Error("Expected an initial social post for this test.")
    }

    const initialLikeCount = post.likeCount
    const initialLikedState = post.likedByMe
    const initialSavedState = post.savedByMe

    act(() => {
      result.current.actions.toggleSocialPostLike(post.id)
      result.current.actions.toggleSocialPostSave(post.id)
    })

    const likedPost = result.current.state.socialPosts.find(
      (item) => item.id === post.id,
    )

    expect(likedPost?.likedByMe).toBe(!initialLikedState)
    expect(likedPost?.likeCount).toBe(
      initialLikeCount + (initialLikedState ? -1 : 1),
    )
    expect(likedPost?.savedByMe).toBe(!initialSavedState)

    act(() => {
      result.current.actions.toggleSocialPostLike(post.id)
    })

    const restoredPost = result.current.state.socialPosts.find(
      (item) => item.id === post.id,
    )

    expect(restoredPost?.likedByMe).toBe(initialLikedState)
    expect(restoredPost?.likeCount).toBe(initialLikeCount)
    expect(restoredPost?.savedByMe).toBe(!initialSavedState)
  })

})
