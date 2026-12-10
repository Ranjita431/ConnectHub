export type User = {
  id: string
  name: string
  role: string
  bio: string
  interests: string[]
  color: string
}

export type Community = {
  id: string
  name: string
  category: string
  description: string
  memberCount: number
  style: "studio" | "reading" | "outdoors" | "garden" | "technology"
  memberIds: string[]
}

export type PostComment = {
  id: string
  postId: string
  authorId: string
  text: string
  createdAt: string
}

export type Post = {
  id: string
  authorId: string
  message: string
  createdAt: string
  kind: "photo" | "text" | "video" | "multi"
  imageUrls: string[]
  likeCount: number
  likedByMe: boolean
  savedByMe: boolean
  commentCount: number
  comments?: PostComment[]
  location?: string
}
