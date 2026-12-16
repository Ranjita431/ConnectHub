import { describe, expect, it } from "vitest"
import type { Community, Post, User } from "@/types"
import {
  findUserById,
  findCommunityById,
  filterPostsByAuthor,
} from "./demo-platform-utils"

const users: User[] = [
  {
    id: "user-1",
    name: "Avery Stone",
    role: "Designer",
    bio: "Enjoys illustration.",
    interests: ["Design", "Art"],
    color: "bg-purple-100",
  },
  {
    id: "user-2",
    name: "Jordan Lee",
    role: "Gardener",
    bio: "Enjoys growing plants.",
    interests: ["Gardening"],
    color: "bg-green-100",
  },
]

const communities: Community[] = [
  {
    id: "community-1",
    name: "Open Studio",
    category: "Creative",
    description: "A space for creative people.",
    memberCount: 12,
    style: "studio",
    memberIds: ["user-1"],
  },
]

const posts: Post[] = [
  {
    id: "post-1",
    authorId: "user-1",
    message: "A creative update.",
    createdAt: "Today",
    kind: "text",
    imageUrls: [],
    likeCount: 2,
    likedByMe: false,
    savedByMe: false,
    commentCount: 0,
  },
  {
    id: "post-2",
    authorId: "user-2",
    message: "A gardening update.",
    createdAt: "Yesterday",
    kind: "photo",
    imageUrls: ["/images/garden.jpg"],
    likeCount: 4,
    likedByMe: true,
    savedByMe: false,
    commentCount: 0,
  },
]

describe("findUserById", () => {
  it("returns the matching user", () => {
    expect(findUserById(users, "user-1")).toEqual(users[0])
  })

  it("returns undefined when the user does not exist", () => {
    expect(findUserById(users, "unknown-user")).toBeUndefined()
  })
})

describe("findCommunityById", () => {
  it("returns the matching community", () => {
    expect(findCommunityById(communities, "community-1")).toEqual(
      communities[0],
    )
  })

  it("returns undefined when the community does not exist", () => {
    expect(findCommunityById(communities, "unknown-community")).toBeUndefined()
  })
})

describe("filterPostsByAuthor", () => {
  it("returns only posts belonging to the requested author", () => {
    expect(filterPostsByAuthor(posts, "user-1")).toEqual([posts[0]])
  })

  it("returns an empty array when the author has no posts", () => {
    expect(filterPostsByAuthor(posts, "unknown-user")).toEqual([])
  })
})
