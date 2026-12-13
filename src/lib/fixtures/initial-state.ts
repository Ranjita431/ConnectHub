import { demoCommunities } from "./communities"
import type { DemoPlatformState } from "@/types/demo-platform"

export const initialDemoPlatformState: DemoPlatformState = {
  profile: {
    name: "Alex Morgan",
    email: "alex@example.com",
    bio: "Curious about people, places, and the ideas that bring us together.",
    interests: ["Design", "Community", "Photo walks"],
  },
  preferences: {
    profileVisibility: "public",
    connectionEmails: true,
    communityDigestEmails: true,
    messageEmails: false,
    weeklyRecapEmails: false,
  },
  communities: demoCommunities,
  joinedCommunityIds: ["open-studio", "margin-notes"],
  connectedPersonIds: ["jordan-lee", "maya-chen"],
  receivedRequestIds: ["samira-patel"],
  sentRequestIds: ["noa-williams"],

  // People the current demo user follows.
  followingPersonIds: ["jordan-lee", "maya-chen"],

  // Stories the current demo user has already viewed.
  viewedStoryIds: [],

  posts: [
    {
      id: "post-open-studio-prompt",
      communityId: "open-studio",
      authorId: "maya-chen",
      prompt: "A little creative prompt for the week",
      message:
        "I’m trying to make more things before I feel ready. What’s a small project you’ve been meaning to start?",
      createdAt: "2 hours ago",
      likeCount: 12,
      likedByMe: false,
    },
    {
      id: "post-margin-notes-recommendation",
      communityId: "margin-notes",
      authorId: "noah-williams",
      message:
        "What’s a book you still find yourself recommending, even years after reading it?",
      createdAt: "Yesterday",
      likeCount: 8,
      likedByMe: false,
    },
    {
      id: "post-field-notes-walk",
      communityId: "field-notes",
      authorId: "camila-rocha",
      message:
        "Found a quiet path beside the river this weekend. What nearby place helps you reset?",
      createdAt: "Monday",
      likeCount: 6,
      likedByMe: false,
    },
  ],

  socialPosts: [
    {
      id: "social-maya-studio",
      authorId: "maya-chen",
      message:
        "The work is never as polished in the room as it feels in your head. Sharing today’s in-progress print anyway.",
      createdAt: "18 minutes ago",
      kind: "photo",
      imageUrls: [
        "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=1200&q=88",
      ],
      likeCount: 48,
      likedByMe: false,
      savedByMe: false,
      commentCount: 7,
      comments: [],
      location: "Eastside Print Room",
    },
    {
      id: "social-jordan-garden",
      authorId: "jordan-lee",
      message:
        "Three tomatoes, one basil plant, and a tiny bee that has adopted the balcony.",
      createdAt: "1 hour ago",
      kind: "multi",
      imageUrls: [
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=85",
        "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=900&q=85",
      ],
      likeCount: 73,
      likedByMe: true,
      savedByMe: false,
      commentCount: 12,
      comments: [],
      location: "Home balcony",
    },
    {
      id: "social-samira-text",
      authorId: "samira-patel",
      message:
        "A small reminder: your unfinished work is still evidence of curiosity. It does not have to become impressive to be worth continuing.",
      createdAt: "3 hours ago",
      kind: "text",
      imageUrls: [],
      likeCount: 129,
      likedByMe: false,
      savedByMe: true,
      commentCount: 24,
      comments: [],
    },
  ],

  conversations: [
    {
      id: "conversation-jordan",
      personId: "jordan-lee",
      unreadCount: 1,
      messages: [
        {
          id: "message-jordan-1",
          senderId: "jordan-lee",
          text: "The basil finally made it through the heatwave!",
          createdAt: "Yesterday",
        },
        {
          id: "message-jordan-2",
          senderId: "alex",
          text: "That deserves a tiny balcony celebration.",
          createdAt: "Yesterday",
        },
        {
          id: "message-jordan-3",
          senderId: "jordan-lee",
          text: "Absolutely. I’ll share a photo in Tiny Gardeners.",
          createdAt: "9:42 AM",
        },
      ],
    },
    {
      id: "conversation-maya",
      personId: "maya-chen",
      unreadCount: 0,
      messages: [
        {
          id: "message-maya-1",
          senderId: "alex",
          text: "How is the new print coming along?",
          createdAt: "Tuesday",
        },
        {
          id: "message-maya-2",
          senderId: "maya-chen",
          text: "Slowly, but I’m learning to enjoy the in-between.",
          createdAt: "Tuesday",
        },
      ],
    },
  ],

  notifications: [
    {
      id: "notification-request-samira",
      type: "connection",
      actorId: "samira-patel",
      title: "Samira would like to connect",
      description: "You both enjoy independent art and making things.",
      createdAt: "12 minutes ago",
      href: "/connections",
      isRead: false,
    },
    {
      id: "notification-message-jordan",
      type: "message",
      actorId: "jordan-lee",
      title: "Jordan sent you a message",
      description: "“I’ll share a photo in Tiny Gardeners.”",
      createdAt: "1 hour ago",
      href: "/messages?person=jordan-lee",
      isRead: false,
    },
    {
      id: "notification-post-open-studio",
      type: "community",
      actorId: "maya-chen",
      title: "A new conversation in The Open Studio",
      description: "Maya shared this week’s creative prompt.",
      createdAt: "2 hours ago",
      href: "/communities/open-studio",
      isRead: true,
    },
    {
      id: "notification-welcome",
      type: "platform",
      title: "Welcome to your ConnectHub space",
      description: "Explore a community or meet someone new today.",
      createdAt: "Yesterday",
      href: "/explore",
      isRead: true,
    },
  ],

  nextMessageId: 1,
  nextPostId: 1,
  nextCommentId: 1,

  // Moments interactions.
  likedMomentIds: [],
  momentComments: [],
  nextMomentCommentId: 1,

  // Reels interactions (independent from Moments).
  likedReelIds: [],
  reelComments: [],
  nextReelCommentId: 1,
}
