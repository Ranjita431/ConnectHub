"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react"
import {
  initialDemoPlatformState,
  type DemoPlatformState,
  type DemoPreferences,
  type DemoProfile,
  type MomentComment,
  type ReelComment,
  type SocialComment,
  type SocialPost,
} from "./demo-platform"

const STORAGE_KEY = "connecthub-demo-state"
const CURRENT_USER_ID = "alex"

type PlatformAction =
  | { type: "state/hydrate"; state: DemoPlatformState }
  | { type: "connection/request"; personId: string }
  | { type: "connection/accept"; personId: string }
  | { type: "connection/decline"; personId: string }
  | { type: "connection/cancel"; personId: string }
  | { type: "connection/remove"; personId: string }
  | { type: "follow/add"; personId: string }
  | { type: "follow/remove"; personId: string }
  | { type: "story/view"; storyId: string }
  | { type: "community/join"; communityId: string }
  | { type: "community/leave"; communityId: string }
  | {
      type: "post/create"
      communityId: string
      message: string
      createdAt: string
    }
  | { type: "post/like"; postId: string }
  | { type: "social/like"; postId: string }
  | { type: "social/save"; postId: string }
  | {
      type: "social/comment"
      postId: string
      text: string
      createdAt: string
    }
  | {
      type: "social/create"
      message: string
      createdAt: string
      imageUrls: string[]
    }
  | { type: "moment/like"; momentId: string }
  | {
      type: "moment/comment"
      momentId: string
      text: string
      createdAt: string
    }
  | { type: "reel/like"; reelId: string }
  | {
      type: "reel/comment"
      reelId: string
      text: string
      createdAt: string
    }
  | {
      type: "message/send"
      conversationId: string
      text: string
      createdAt: string
    }
  | {
      type: "message/reply"
      conversationId: string
      senderId: string
      text: string
      createdAt: string
    }
  | { type: "message/read"; conversationId: string }
  | { type: "notification/read"; notificationId: string }
  | { type: "notification/read-all" }
  | { type: "notification/dismiss"; notificationId: string }
  | { type: "profile/update"; profile: Partial<DemoProfile> }
  | { type: "preferences/update"; preferences: Partial<DemoPreferences> }

function normalizeStoredState(
  stored: Partial<DemoPlatformState>,
): DemoPlatformState {
  const base = initialDemoPlatformState

  const socialPosts: SocialPost[] = (
    stored.socialPosts ?? base.socialPosts
  ).map((post) => ({
    ...post,
    comments: post.comments ?? [],
    imageUrls: post.imageUrls ?? [],
    likeCount: post.likeCount ?? 0,
    commentCount: post.commentCount ?? 0,
    likedByMe: post.likedByMe ?? false,
    savedByMe: post.savedByMe ?? false,
  }))

  return {
    ...base,
    ...stored,
    profile: {
      ...base.profile,
      ...stored.profile,
    },
    preferences: {
      ...base.preferences,
      ...stored.preferences,
    },
    communities: stored.communities ?? base.communities,
    joinedCommunityIds: stored.joinedCommunityIds ?? base.joinedCommunityIds,
    connectedPersonIds: stored.connectedPersonIds ?? base.connectedPersonIds,
    receivedRequestIds: stored.receivedRequestIds ?? base.receivedRequestIds,
    sentRequestIds: stored.sentRequestIds ?? base.sentRequestIds,
    followingPersonIds: stored.followingPersonIds ?? base.followingPersonIds,
    viewedStoryIds: stored.viewedStoryIds ?? [],
    posts: stored.posts ?? base.posts,
    socialPosts,
    likedMomentIds: stored.likedMomentIds ?? [],
    momentComments: stored.momentComments ?? [],
    nextMomentCommentId: stored.nextMomentCommentId ?? 1,
    likedReelIds: stored.likedReelIds ?? [],
    reelComments: stored.reelComments ?? [],
    nextReelCommentId: stored.nextReelCommentId ?? 1,
    conversations: stored.conversations ?? base.conversations,
    notifications: stored.notifications ?? base.notifications,
    nextMessageId: stored.nextMessageId ?? base.nextMessageId,
    nextPostId: stored.nextPostId ?? base.nextPostId,
    nextCommentId: stored.nextCommentId ?? base.nextCommentId,
  }
}

function platformReducer(
  state: DemoPlatformState,
  action: PlatformAction,
): DemoPlatformState {
  switch (action.type) {
    case "state/hydrate":
      return normalizeStoredState(action.state)

    case "connection/request":
      if (
        state.connectedPersonIds.includes(action.personId) ||
        state.sentRequestIds.includes(action.personId) ||
        state.receivedRequestIds.includes(action.personId)
      ) {
        return state
      }

      return {
        ...state,
        sentRequestIds: [...state.sentRequestIds, action.personId],
      }

    case "connection/accept":
      if (!state.receivedRequestIds.includes(action.personId)) return state

      return {
        ...state,
        receivedRequestIds: state.receivedRequestIds.filter(
          (id) => id !== action.personId,
        ),
        connectedPersonIds: state.connectedPersonIds.includes(action.personId)
          ? state.connectedPersonIds
          : [...state.connectedPersonIds, action.personId],
        notifications: state.notifications.map((notification) =>
          notification.actorId === action.personId &&
          notification.type === "connection"
            ? { ...notification, isRead: true }
            : notification,
        ),
      }

    case "connection/decline":
      return {
        ...state,
        receivedRequestIds: state.receivedRequestIds.filter(
          (id) => id !== action.personId,
        ),
        notifications: state.notifications.map((notification) =>
          notification.actorId === action.personId &&
          notification.type === "connection"
            ? { ...notification, isRead: true }
            : notification,
        ),
      }

    case "connection/cancel":
      return {
        ...state,
        sentRequestIds: state.sentRequestIds.filter(
          (id) => id !== action.personId,
        ),
      }

    case "connection/remove":
      return {
        ...state,
        connectedPersonIds: state.connectedPersonIds.filter(
          (id) => id !== action.personId,
        ),
      }

    case "follow/add":
      if (
        state.followingPersonIds.includes(action.personId) ||
        action.personId === CURRENT_USER_ID
      ) {
        return state
      }

      return {
        ...state,
        followingPersonIds: [...state.followingPersonIds, action.personId],
      }

    case "follow/remove":
      return {
        ...state,
        followingPersonIds: state.followingPersonIds.filter(
          (id) => id !== action.personId,
        ),
      }

    case "story/view":
      if (state.viewedStoryIds.includes(action.storyId)) return state

      return {
        ...state,
        viewedStoryIds: [...state.viewedStoryIds, action.storyId],
      }

    case "community/join":
      if (state.joinedCommunityIds.includes(action.communityId)) return state

      return {
        ...state,
        joinedCommunityIds: [...state.joinedCommunityIds, action.communityId],
        communities: state.communities.map((community) =>
          community.id === action.communityId
            ? { ...community, memberCount: community.memberCount + 1 }
            : community,
        ),
      }

    case "community/leave":
      if (!state.joinedCommunityIds.includes(action.communityId)) return state

      return {
        ...state,
        joinedCommunityIds: state.joinedCommunityIds.filter(
          (id) => id !== action.communityId,
        ),
        communities: state.communities.map((community) =>
          community.id === action.communityId
            ? {
                ...community,
                memberCount: Math.max(0, community.memberCount - 1),
              }
            : community,
        ),
      }

    case "post/create": {
      const message = action.message.trim()

      if (!message || !state.joinedCommunityIds.includes(action.communityId)) {
        return state
      }

      return {
        ...state,
        nextPostId: state.nextPostId + 1,
        posts: [
          {
            id: `demo-post-${state.nextPostId}`,
            communityId: action.communityId,
            authorId: CURRENT_USER_ID,
            message,
            createdAt: action.createdAt,
            likeCount: 0,
            likedByMe: false,
          },
          ...state.posts,
        ],
      }
    }

    case "post/like":
      return {
        ...state,
        posts: state.posts.map((post) =>
          post.id === action.postId
            ? {
                ...post,
                likedByMe: !post.likedByMe,
                likeCount: Math.max(
                  0,
                  post.likeCount + (post.likedByMe ? -1 : 1),
                ),
              }
            : post,
        ),
      }

    case "social/like":
      return {
        ...state,
        socialPosts: state.socialPosts.map((post) =>
          post.id === action.postId
            ? {
                ...post,
                likedByMe: !post.likedByMe,
                likeCount: Math.max(
                  0,
                  post.likeCount + (post.likedByMe ? -1 : 1),
                ),
              }
            : post,
        ),
      }

    case "social/save":
      return {
        ...state,
        socialPosts: state.socialPosts.map((post) =>
          post.id === action.postId
            ? { ...post, savedByMe: !post.savedByMe }
            : post,
        ),
      }

    case "social/comment": {
      const text = action.text.trim()
      if (!text) return state

      const comment: SocialComment = {
        id: `demo-comment-${state.nextCommentId}`,
        postId: action.postId,
        authorId: CURRENT_USER_ID,
        text,
        createdAt: action.createdAt,
      }

      return {
        ...state,
        nextCommentId: state.nextCommentId + 1,
        socialPosts: state.socialPosts.map((post) =>
          post.id === action.postId
            ? {
                ...post,
                comments: [...(post.comments ?? []), comment],
                commentCount: post.commentCount + 1,
              }
            : post,
        ),
      }
    }

    case "social/create": {
      const message = action.message.trim()
      if (!message && action.imageUrls.length === 0) return state

      const newPost: SocialPost = {
        id: `social-post-${state.nextPostId}`,
        authorId: CURRENT_USER_ID,
        message,
        createdAt: action.createdAt,
        kind:
          action.imageUrls.length > 1
            ? "multi"
            : action.imageUrls.length === 1
              ? "photo"
              : "text",
        imageUrls: action.imageUrls,
        likeCount: 0,
        likedByMe: false,
        savedByMe: false,
        commentCount: 0,
        comments: [],
        location: "Shared locally",
      }

      return {
        ...state,
        socialPosts: [newPost, ...state.socialPosts],
        nextPostId: state.nextPostId + 1,
      }
    }

    case "moment/like": {
      const isLiked = state.likedMomentIds.includes(action.momentId)

      return {
        ...state,
        likedMomentIds: isLiked
          ? state.likedMomentIds.filter((id) => id !== action.momentId)
          : [...state.likedMomentIds, action.momentId],
      }
    }

    case "moment/comment": {
      const text = action.text.trim()
      if (!text) return state

      const comment: MomentComment = {
        id: `demo-moment-comment-${state.nextMomentCommentId}`,
        momentId: action.momentId,
        authorId: CURRENT_USER_ID,
        text,
        createdAt: action.createdAt,
      }

      return {
        ...state,
        momentComments: [...state.momentComments, comment],
        nextMomentCommentId: state.nextMomentCommentId + 1,
      }
    }

    case "reel/like": {
      const isLiked = state.likedReelIds.includes(action.reelId)

      return {
        ...state,
        likedReelIds: isLiked
          ? state.likedReelIds.filter((id) => id !== action.reelId)
          : [...state.likedReelIds, action.reelId],
      }
    }

    case "reel/comment": {
      const text = action.text.trim()
      if (!text) return state

      const comment: ReelComment = {
        id: `demo-reel-comment-${state.nextReelCommentId}`,
        reelId: action.reelId,
        authorId: CURRENT_USER_ID,
        text,
        createdAt: action.createdAt,
      }

      return {
        ...state,
        reelComments: [...state.reelComments, comment],
        nextReelCommentId: state.nextReelCommentId + 1,
      }
    }

    case "message/send": {
      const text = action.text.trim()
      if (!text) return state

      const conversationExists = state.conversations.some(
        (conversation) => conversation.id === action.conversationId,
      )

      if (!conversationExists) return state

      const updatedConversations = state.conversations.map((conversation) =>
        conversation.id === action.conversationId
          ? {
              ...conversation,
              unreadCount: 0,
              messages: [
                ...conversation.messages,
                {
                  id: `demo-message-${state.nextMessageId}`,
                  senderId: CURRENT_USER_ID,
                  text,
                  createdAt: action.createdAt,
                },
              ],
            }
          : conversation,
      )

      const updatedConversation = updatedConversations.find(
        (conversation) => conversation.id === action.conversationId,
      )

      return {
        ...state,
        nextMessageId: state.nextMessageId + 1,
        conversations: updatedConversation
          ? [
              updatedConversation,
              ...updatedConversations.filter(
                (conversation) => conversation.id !== action.conversationId,
              ),
            ]
          : updatedConversations,
      }
    }

    case "message/reply": {
      const text = action.text.trim()
      if (!text) return state

      const conversationExists = state.conversations.some(
        (conversation) => conversation.id === action.conversationId,
      )

      if (!conversationExists) return state

      const updatedConversations = state.conversations.map((conversation) =>
        conversation.id === action.conversationId
          ? {
              ...conversation,
              unreadCount: 0,
              messages: [
                ...conversation.messages,
                {
                  id: `demo-message-${state.nextMessageId}`,
                  senderId: action.senderId,
                  text,
                  createdAt: action.createdAt,
                },
              ],
            }
          : conversation,
      )

      const updatedConversation = updatedConversations.find(
        (conversation) => conversation.id === action.conversationId,
      )

      return {
        ...state,
        nextMessageId: state.nextMessageId + 1,
        conversations: updatedConversation
          ? [
              updatedConversation,
              ...updatedConversations.filter(
                (conversation) => conversation.id !== action.conversationId,
              ),
            ]
          : updatedConversations,
      }
    }

    case "message/read":
      return {
        ...state,
        conversations: state.conversations.map((conversation) =>
          conversation.id === action.conversationId
            ? { ...conversation, unreadCount: 0 }
            : conversation,
        ),
        notifications: state.notifications.map((notification) =>
          notification.type === "message" &&
          notification.actorId ===
            state.conversations.find(
              (conversation) => conversation.id === action.conversationId,
            )?.personId
            ? { ...notification, isRead: true }
            : notification,
        ),
      }

    case "notification/read":
      return {
        ...state,
        notifications: state.notifications.map((notification) =>
          notification.id === action.notificationId
            ? { ...notification, isRead: true }
            : notification,
        ),
      }

    case "notification/read-all":
      return {
        ...state,
        notifications: state.notifications.map((notification) => ({
          ...notification,
          isRead: true,
        })),
      }

    case "notification/dismiss":
      return {
        ...state,
        notifications: state.notifications.filter(
          (notification) => notification.id !== action.notificationId,
        ),
      }

    case "profile/update":
      return {
        ...state,
        profile: { ...state.profile, ...action.profile },
      }

    case "preferences/update":
      return {
        ...state,
        preferences: { ...state.preferences, ...action.preferences },
      }
  }
}

type DemoPlatformActions = {
  requestConnection: (personId: string) => void
  acceptConnection: (personId: string) => void
  declineConnection: (personId: string) => void
  cancelConnectionRequest: (personId: string) => void
  removeConnection: (personId: string) => void
  followPerson: (personId: string) => void
  unfollowPerson: (personId: string) => void
  markStoryViewed: (storyId: string) => void
  joinCommunity: (communityId: string) => void
  leaveCommunity: (communityId: string) => void
  createPost: (communityId: string, message: string) => void
  togglePostLike: (postId: string) => void
  toggleSocialPostLike: (postId: string) => void
  toggleSocialPostSave: (postId: string) => void
  addSocialPostComment: (postId: string, text?: string) => void
  createSocialPost: (message: string, imageUrls: string[]) => void
  toggleMomentLike: (momentId: string) => void
  addMomentComment: (momentId: string, text: string) => void
  toggleReelLike: (reelId: string) => void
  addReelComment: (reelId: string, text: string) => void
  sendMessage: (conversationId: string, text: string) => void
  receiveMessage: (
    conversationId: string,
    senderId: string,
    text: string,
  ) => void
  markConversationRead: (conversationId: string) => void
  markNotificationRead: (notificationId: string) => void
  markAllNotificationsRead: () => void
  dismissNotification: (notificationId: string) => void
  updateProfile: (profile: Partial<DemoProfile>) => void
  updatePreferences: (preferences: Partial<DemoPreferences>) => void
}

type DemoPlatformContextValue = {
  state: DemoPlatformState
  actions: DemoPlatformActions
}

const DemoPlatformContext = createContext<DemoPlatformContextValue | null>(null)

function currentTimeLabel() {
  return new Intl.DateTimeFormat("en", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date())
}

export function DemoPlatformProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    platformReducer,
    initialDemoPlatformState,
  )
  const [hasHydrated, setHasHydrated] = useState(false)

  useEffect(() => {
    try {
      const storedState = window.localStorage.getItem(STORAGE_KEY)

      if (storedState) {
        const parsedState = JSON.parse(
          storedState,
        ) as Partial<DemoPlatformState>

        dispatch({
          type: "state/hydrate",
          state: normalizeStoredState(parsedState),
        })
      }
    } catch {
      // If storage is unavailable or invalid, the initial demo state is used.
    } finally {
      setHasHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hasHydrated) return

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // The demo remains usable in memory if storage is unavailable or full.
    }
  }, [state, hasHydrated])

  const requestConnection = useCallback(
    (personId: string) => dispatch({ type: "connection/request", personId }),
    [],
  )

  const acceptConnection = useCallback(
    (personId: string) => dispatch({ type: "connection/accept", personId }),
    [],
  )

  const declineConnection = useCallback(
    (personId: string) => dispatch({ type: "connection/decline", personId }),
    [],
  )

  const cancelConnectionRequest = useCallback(
    (personId: string) => dispatch({ type: "connection/cancel", personId }),
    [],
  )

  const removeConnection = useCallback(
    (personId: string) => dispatch({ type: "connection/remove", personId }),
    [],
  )

  const followPerson = useCallback(
    (personId: string) => dispatch({ type: "follow/add", personId }),
    [],
  )

  const unfollowPerson = useCallback(
    (personId: string) => dispatch({ type: "follow/remove", personId }),
    [],
  )

  const markStoryViewed = useCallback(
    (storyId: string) => dispatch({ type: "story/view", storyId }),
    [],
  )

  const joinCommunity = useCallback(
    (communityId: string) => dispatch({ type: "community/join", communityId }),
    [],
  )

  const leaveCommunity = useCallback(
    (communityId: string) => dispatch({ type: "community/leave", communityId }),
    [],
  )

  const createPost = useCallback(
    (communityId: string, message: string) =>
      dispatch({
        type: "post/create",
        communityId,
        message,
        createdAt: currentTimeLabel(),
      }),
    [],
  )

  const togglePostLike = useCallback(
    (postId: string) => dispatch({ type: "post/like", postId }),
    [],
  )

  const toggleSocialPostLike = useCallback(
    (postId: string) => dispatch({ type: "social/like", postId }),
    [],
  )

  const toggleSocialPostSave = useCallback(
    (postId: string) => dispatch({ type: "social/save", postId }),
    [],
  )

  const addSocialPostComment = useCallback(
    (postId: string, text = "") =>
      dispatch({
        type: "social/comment",
        postId,
        text,
        createdAt: currentTimeLabel(),
      }),
    [],
  )

  const createSocialPost = useCallback(
    (message: string, imageUrls: string[]) =>
      dispatch({
        type: "social/create",
        message,
        createdAt: currentTimeLabel(),
        imageUrls,
      }),
    [],
  )

  const toggleMomentLike = useCallback(
    (momentId: string) => dispatch({ type: "moment/like", momentId }),
    [],
  )

  const addMomentComment = useCallback(
    (momentId: string, text: string) =>
      dispatch({
        type: "moment/comment",
        momentId,
        text,
        createdAt: currentTimeLabel(),
      }),
    [],
  )

  const toggleReelLike = useCallback(
    (reelId: string) => dispatch({ type: "reel/like", reelId }),
    [],
  )

  const addReelComment = useCallback(
    (reelId: string, text: string) =>
      dispatch({
        type: "reel/comment",
        reelId,
        text,
        createdAt: currentTimeLabel(),
      }),
    [],
  )

  const sendMessage = useCallback(
    (conversationId: string, text: string) =>
      dispatch({
        type: "message/send",
        conversationId,
        text,
        createdAt: currentTimeLabel(),
      }),
    [],
  )

  const receiveMessage = useCallback(
    (conversationId: string, senderId: string, text: string) =>
      dispatch({
        type: "message/reply",
        conversationId,
        senderId,
        text,
        createdAt: currentTimeLabel(),
      }),
    [],
  )

  const markConversationRead = useCallback(
    (conversationId: string) =>
      dispatch({ type: "message/read", conversationId }),
    [],
  )

  const markNotificationRead = useCallback(
    (notificationId: string) =>
      dispatch({ type: "notification/read", notificationId }),
    [],
  )

  const markAllNotificationsRead = useCallback(
    () => dispatch({ type: "notification/read-all" }),
    [],
  )

  const dismissNotification = useCallback(
    (notificationId: string) =>
      dispatch({ type: "notification/dismiss", notificationId }),
    [],
  )

  const updateProfile = useCallback(
    (profile: Partial<DemoProfile>) =>
      dispatch({ type: "profile/update", profile }),
    [],
  )

  const updatePreferences = useCallback(
    (preferences: Partial<DemoPreferences>) =>
      dispatch({ type: "preferences/update", preferences }),
    [],
  )

  const actions = useMemo(
    () => ({
      requestConnection,
      acceptConnection,
      declineConnection,
      cancelConnectionRequest,
      removeConnection,
      followPerson,
      unfollowPerson,
      markStoryViewed,
      joinCommunity,
      leaveCommunity,
      createPost,
      togglePostLike,
      toggleSocialPostLike,
      toggleSocialPostSave,
      addSocialPostComment,
      createSocialPost,
      toggleMomentLike,
      addMomentComment,
      toggleReelLike,
      addReelComment,
      sendMessage,
      receiveMessage,
      markConversationRead,
      markNotificationRead,
      markAllNotificationsRead,
      dismissNotification,
      updateProfile,
      updatePreferences,
    }),
    [
      requestConnection,
      acceptConnection,
      declineConnection,
      cancelConnectionRequest,
      removeConnection,
      followPerson,
      unfollowPerson,
      markStoryViewed,
      joinCommunity,
      leaveCommunity,
      createPost,
      togglePostLike,
      toggleSocialPostLike,
      toggleSocialPostSave,
      addSocialPostComment,
      createSocialPost,
      toggleMomentLike,
      addMomentComment,
      toggleReelLike,
      addReelComment,
      sendMessage,
      receiveMessage,
      markConversationRead,
      markNotificationRead,
      markAllNotificationsRead,
      dismissNotification,
      updateProfile,
      updatePreferences,
    ],
  )

  const value = useMemo(() => ({ state, actions }), [state, actions])

  return (
    <DemoPlatformContext.Provider value={value}>
      {children}
    </DemoPlatformContext.Provider>
  )
}

export function useDemoPlatform() {
  const context = useContext(DemoPlatformContext)

  if (!context) {
    throw new Error(
      "useDemoPlatform must be used within a DemoPlatformProvider",
    )
  }

  return context
}

export function getConnectionStatus(
  state: DemoPlatformState,
  personId: string,
) {
  if (state.connectedPersonIds.includes(personId)) return "connected" as const
  if (state.receivedRequestIds.includes(personId)) return "received" as const
  if (state.sentRequestIds.includes(personId)) return "sent" as const
  return "suggested" as const
}
