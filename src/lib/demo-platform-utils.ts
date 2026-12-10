import type { Community, Post, User } from "@/types"

export function findUserById(users: User[], userId: string): User | undefined {
  return users.find((user) => user.id === userId)
}

export function findCommunityById(
  communities: Community[],
  communityId: string,
): Community | undefined {
  return communities.find((community) => community.id === communityId)
}

export function filterPostsByAuthor(posts: Post[], authorId: string): Post[] {
  return posts.filter((post) => post.authorId === authorId)
}
