import type { Community, Post, PostComment, User } from "@/types"

export type DemoPerson = User
export type DemoCommunity = Community
export type SocialComment = PostComment
export type SocialPost = Post

export type CommunityPost = {
  id: string
  communityId: string
  authorId: string
  message: string
  createdAt: string
  prompt?: string
  likeCount: number
  likedByMe: boolean
}

export type DemoMessage = {
  id: string
  senderId: string
  text: string
  createdAt: string
}

export type DemoConversation = {
  id: string
  personId: string
  unreadCount: number
  messages: DemoMessage[]
}

export type DemoNotificationType =
  "connection" | "community" | "message" | "platform"

export type DemoNotification = {
  id: string
  type: DemoNotificationType
  actorId?: string
  title: string
  description: string
  createdAt: string
  href: string
  isRead: boolean
}

export type DemoProfile = {
  name: string
  email: string
  bio: string
  interests: string[]
}

export type DemoStory = {
  id: string
  personId: string
  imageUrl: string
  caption: string
}

export type MomentComment = {
  id: string
  momentId: string
  authorId: string
  text: string
  createdAt: string
}

export type ReelComment = {
  id: string
  reelId: string
  authorId: string
  text: string
  createdAt: string
}

export type DemoMoment = {
  id: string
  creatorId: string
  videoUrl: string
  posterUrl: string
  caption: string
  likeCount: number
  commentCount: number
}

export type DemoPreferences = {
  profileVisibility: "public" | "connections"
  connectionEmails: boolean
  communityDigestEmails: boolean
  messageEmails: boolean
  weeklyRecapEmails: boolean
}

export type DemoPlatformState = {
  profile: DemoProfile
  preferences: DemoPreferences
  communities: DemoCommunity[]
  joinedCommunityIds: string[]
  connectedPersonIds: string[]
  receivedRequestIds: string[]
  sentRequestIds: string[]
  followingPersonIds: string[]
  viewedStoryIds: string[]
  posts: CommunityPost[]
  socialPosts: SocialPost[]
  conversations: DemoConversation[]
  notifications: DemoNotification[]
  nextMessageId: number
  nextPostId: number
  nextCommentId: number
  likedMomentIds: string[]
  momentComments: MomentComment[]
  nextMomentCommentId: number
  likedReelIds: string[]
  reelComments: ReelComment[]
  nextReelCommentId: number
}
