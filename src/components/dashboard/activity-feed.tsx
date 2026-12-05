"use client"

import { ChangeEvent, FormEvent, useState } from "react"
import Link from "next/link"
import {
  Bookmark,
  ChevronRight,
  Ellipsis,
  ChevronLeft,
  Heart,
  ImagePlus,
  MessageCircle,
  Send,
  Share2,
  X,
} from "lucide-react"
import { Avatar } from "@/components/ui/avatar"
import { demoPeople, demoStories } from "@/lib/demo-platform"
import { useDemoPlatform } from "@/lib/demo-platform-state"

export function ActivityFeed() {
  const { state, actions } = useDemoPlatform()
  const [storyIndex, setStoryIndex] = useState<number | null>(null)
  const [caption, setCaption] = useState("")
  const [previews, setPreviews] = useState<string[]>([])
  const [commentPostId, setCommentPostId] = useState<string | null>(null)
  const [comment, setComment] = useState("")
  const [openOptionsPostId, setOpenOptionsPostId] = useState<string | null>(
    null,
  )

  function handleImages(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []).slice(
      0,
      4 - previews.length,
    )

    if (!files.length) return

    const nextPreviews = files.map((file) => URL.createObjectURL(file))
    setPreviews((current) => [...current, ...nextPreviews].slice(0, 4))
    event.target.value = ""
  }

  function removePreview(preview: string) {
    URL.revokeObjectURL(preview)
    setPreviews((current) => current.filter((item) => item !== preview))
  }

  function submitPost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!caption.trim() && previews.length === 0) return

    actions.createSocialPost(caption, previews)
    setCaption("")
    setPreviews([])
  }

  function submitComment(postId: string) {
    const trimmedComment = comment.trim()

    if (!trimmedComment) return

    actions.addSocialPostComment(postId, trimmedComment)
    setComment("")
  }

  async function sharePost(post: (typeof state.socialPosts)[number]) {
    const shareData = {
      title: "ConnectHub post",
      text: post.message,
      url: window.location.href,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        await navigator.clipboard.writeText(window.location.href)
      }
    } catch {
      // Sharing is optional in browsers that do not expose clipboard APIs.
    }
  }

  const activeStory =
    storyIndex === null ? null : demoStories[storyIndex % demoStories.length]

  return (
    <section aria-labelledby="feed-title" className="min-w-0 space-y-5">
      <h2 id="feed-title" className="sr-only">
        Social feed
      </h2>

      {/* Stories */}
      <section className="border-hub-border bg-hub-surface overflow-hidden rounded-2xl border">
        <div className="border-hub-divider-soft flex items-center justify-between border-b px-4 py-3.5">
          <div>
            <h2 className="text-hub-ink text-[13px] font-bold">Stories</h2>
            <p className="text-hub-muted mt-0.5 text-[11px]">
              Moments from your community
            </p>
          </div>

          <span className="text-hub-brand-mark text-[10px] font-semibold">
            See what&apos;s new
          </span>
        </div>

        <div className="flex scrollbar-none gap-4 overflow-x-auto px-4 py-4">
          <button
            type="button"
            onClick={() => document.getElementById("post-caption")?.focus()}
            className="group flex w-[68px] shrink-0 flex-col items-center gap-2"
          >
            <span className="border-hub-primary-mid bg-hub-primary-wash relative flex size-[62px] items-center justify-center rounded-full border-[1.5px] border-dashed transition-transform group-hover:scale-105">
              <Avatar
                name={state.profile.name}
                size="lg"
                className="bg-hub-primary-soft text-hub-primary-hover size-11 border-2 border-white"
              />

              <span className="bg-hub-primary absolute right-0 bottom-0 flex size-5 items-center justify-center rounded-full border-2 border-white text-white">
                <span className="text-sm leading-none">+</span>
              </span>
            </span>

            <span className="text-hub-body max-w-full truncate text-[10px] font-semibold">
              Your story
            </span>
          </button>

          {demoStories.map((story, index) => {
            const person = demoPeople.find((item) => item.id === story.personId)

            if (!person) return null

            return (
              <button
                key={story.id}
                type="button"
                onClick={() => setStoryIndex(index)}
                className="group flex w-[68px] shrink-0 flex-col items-center gap-2"
              >
                <span className="rounded-full bg-[linear-gradient(145deg,#6E19C6,#A45BE8,#D7BAFF)] p-[2.5px] transition-transform group-hover:scale-105">
                  <span className="bg-hub-surface block rounded-full p-[2px]">
                    <span
                      className="bg-hub-primary-soft block size-[55px] overflow-hidden rounded-full"
                      role="img"
                      aria-label={`${person.name}'s story`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={story.imageUrl}
                        alt=""
                        className="size-full object-cover"
                      />
                    </span>
                  </span>
                </span>

                <span className="text-hub-body group-hover:text-hub-brand-mark max-w-full truncate text-[10px] font-semibold transition-colors">
                  {person.name.split(" ")[0]}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Create post */}
      <form
        onSubmit={submitPost}
        className="border-hub-border bg-hub-surface overflow-hidden rounded-2xl border"
      >
        <div className="px-4 pt-4 sm:px-5">
          <div className="mb-3 flex items-center gap-3">
            <Avatar
              name={state.profile.name}
              size="md"
              className="bg-hub-primary-soft text-hub-primary-hover"
            />

            <div>
              <p className="text-hub-ink text-xs font-bold">
                {state.profile.name}
              </p>
              <p className="text-hub-muted mt-0.5 text-[10px]">
                Share something with your community
              </p>
            </div>
          </div>

          <textarea
            id="post-caption"
            value={caption}
            onChange={(event) => setCaption(event.target.value)}
            maxLength={280}
            rows={3}
            placeholder="What's on your mind?"
            className="border-hub-border bg-hub-primary-wash text-hub-ink placeholder:text-hub-placeholder hover:border-hub-primary-light focus:border-hub-accent focus:bg-hub-surface focus:ring-hub-primary-soft min-h-[90px] w-full resize-y rounded-xl border px-3.5 py-3 text-sm leading-6 transition-colors outline-none focus:ring-2"
          />

          {previews.length > 0 && (
            <div className="grid grid-cols-2 gap-2 pt-3 sm:grid-cols-4">
              {previews.map((preview, index) => (
                <div
                  key={preview}
                  className="bg-hub-primary-soft relative aspect-square overflow-hidden rounded-xl"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={preview}
                    alt={`Upload preview ${index + 1}`}
                    className="size-full object-cover"
                  />

                  <button
                    type="button"
                    aria-label={`Remove upload ${index + 1}`}
                    onClick={() => removePreview(preview)}
                    className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-full bg-[#251638]/75 text-white transition-colors hover:bg-[#251638]"
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-hub-divider-soft mt-3 flex items-center justify-between border-t px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <label className="text-hub-brand-mark hover:bg-hub-primary-soft inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-3 text-xs font-bold transition-colors">
              <ImagePlus size={17} strokeWidth={1.9} />
              Add photo
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImages}
                disabled={previews.length >= 4}
                className="sr-only"
              />
            </label>

            {previews.length > 0 && (
              <span className="text-hub-muted text-[10px]">
                {previews.length}/4 photos
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={!caption.trim() && previews.length === 0}
            className="inline-flex min-h-9 items-center gap-2 rounded-lg bg-gradient-to-r from-[#7C13DC] to-[#5710B4] px-4 text-xs font-bold text-white shadow-[0_4px_12px_rgba(110,25,198,0.18)] transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(110,25,198,0.25)] disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
          >
            <Send size={13} />
            Share post
          </button>
        </div>
      </form>

      {/* Social posts */}
      <div className="space-y-4">
        {state.socialPosts.map((post) => {
          const person =
            post.authorId === "alex"
              ? null
              : demoPeople.find((item) => item.id === post.authorId)

          const authorName =
            post.authorId === "alex"
              ? state.profile.name
              : (person?.name ?? "ConnectHub member")

          const authorColor =
            person?.color ?? "bg-hub-primary-soft text-hub-primary-hover"

          return (
            <article
              key={post.id}
              className="border-hub-border bg-hub-surface hover:border-hub-primary-light overflow-hidden rounded-2xl border transition-colors"
            >
              {/* Post header */}
              <header className="relative flex items-center gap-3 px-4 py-4 sm:px-5">
                <Avatar name={authorName} size="md" className={authorColor} />

                <div className="min-w-0 flex-1">
                  <p className="text-hub-ink truncate text-[13px] font-bold">
                    {authorName}
                  </p>

                  <p className="text-hub-muted mt-1 text-[10px]">
                    {post.location ? `${post.location} Â· ` : ""}
                    {post.createdAt}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Post options"
                  aria-expanded={openOptionsPostId === post.id}
                  onClick={() =>
                    setOpenOptionsPostId((current) =>
                      current === post.id ? null : post.id,
                    )
                  }
                  className="text-hub-muted hover:bg-hub-primary-soft hover:text-hub-brand-mark flex size-9 items-center justify-center rounded-full transition-colors"
                >
                  <Ellipsis size={20} />
                </button>

                {openOptionsPostId === post.id && (
                  <div className="border-hub-border bg-hub-surface absolute top-14 right-4 z-20 w-48 rounded-xl border p-1.5 shadow-[0_12px_32px_rgba(48,24,75,0.13)]">
                    <button
                      type="button"
                      onClick={() => {
                        actions.toggleSocialPostSave(post.id)
                        setOpenOptionsPostId(null)
                      }}
                      className="text-hub-body hover:bg-hub-primary-wash flex min-h-9 w-full items-center gap-2 rounded-lg px-3 text-left text-xs font-semibold transition-colors"
                    >
                      <Bookmark size={14} className="text-hub-brand-mark" />
                      {post.savedByMe ? "Remove from saved" : "Save post"}
                    </button>

                    {post.authorId !== "alex" && (
                      <Link
                        href={`/profile/${post.authorId}`}
                        onClick={() => setOpenOptionsPostId(null)}
                        className="text-hub-body hover:bg-hub-primary-wash flex min-h-9 w-full items-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors"
                      >
                        <ArrowUpRightIcon />
                        View creator profile
                      </Link>
                    )}
                  </div>
                )}
              </header>

              {post.message && post.kind !== "text" && (
                <p className="text-hub-body px-4 pb-4 text-[13px] leading-[1.8] sm:px-5">
                  {post.message}
                </p>
              )}

              {/* Post images */}
              {post.imageUrls.length > 0 && (
                <div
                  className={`bg-hub-divider-soft grid gap-0.5 overflow-hidden ${
                    post.imageUrls.length > 1 ? "grid-cols-2" : "grid-cols-1"
                  }`}
                >
                  {post.imageUrls.map((url, index) => (
                    <div
                      key={url}
                      className={`bg-hub-primary-soft overflow-hidden ${
                        post.imageUrls.length === 1
                          ? "aspect-[4/3]"
                          : "aspect-[4/5]"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={url}
                        alt={
                          post.message
                            ? `Photo shared by ${authorName}: ${post.message.slice(0, 60)}`
                            : `Photo shared by ${authorName}`
                        }
                        className="size-full object-cover transition-transform duration-500 hover:scale-[1.015]"
                      />

                      {index === 3 && (
                        <span className="sr-only">Additional upload</span>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Text-only post treatment */}
              {post.kind === "text" && (
                <div className="mx-4 mb-4 overflow-hidden rounded-xl bg-gradient-to-br from-[#54218B] via-[#6E19C6] to-[#8D43D1] px-6 py-7 shadow-[0_5px_18px_rgba(84,33,139,0.16)] sm:mx-5">
                  <div className="mb-4 h-1 w-9 rounded-full bg-[#D7BAFF]" />
                  <p className="max-w-md text-lg leading-8 font-semibold tracking-[-0.02em] text-white">
                    {post.message}
                  </p>
                  <p className="mt-5 text-[9px] font-bold tracking-[0.18em] text-white/65 uppercase">
                    Shared on ConnectHub
                  </p>
                </div>
              )}

              {/* Post engagement */}
              <div className="border-hub-divider-soft flex items-center gap-1 border-t px-3 py-2.5 sm:px-4">
                <button
                  type="button"
                  aria-pressed={post.likedByMe}
                  onClick={() => actions.toggleSocialPostLike(post.id)}
                  className={`flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-bold transition-colors ${
                    post.likedByMe
                      ? "bg-hub-danger-soft text-hub-danger"
                      : "text-hub-muted hover:bg-hub-danger-soft hover:text-hub-danger"
                  }`}
                >
                  <Heart
                    size={17}
                    strokeWidth={1.9}
                    fill={post.likedByMe ? "currentColor" : "none"}
                  />
                  <span>{post.likeCount}</span>
                  <span className="hidden sm:inline">Likes</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setCommentPostId((current) =>
                      current === post.id ? null : post.id,
                    )
                  }
                  className={`flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-bold transition-colors ${
                    commentPostId === post.id
                      ? "bg-hub-primary-soft text-hub-brand-mark"
                      : "text-hub-muted hover:bg-hub-primary-soft hover:text-hub-brand-mark"
                  }`}
                >
                  <MessageCircle size={17} strokeWidth={1.9} />
                  <span>{post.commentCount}</span>
                  <span className="hidden sm:inline">Comments</span>
                </button>

                <button
                  type="button"
                  aria-label="Share post"
                  onClick={() => sharePost(post)}
                  className="text-hub-muted hover:bg-hub-primary-soft hover:text-hub-brand-mark flex size-9 items-center justify-center rounded-lg transition-colors"
                >
                  <Share2 size={17} strokeWidth={1.9} />
                </button>

                <button
                  type="button"
                  aria-pressed={post.savedByMe}
                  onClick={() => actions.toggleSocialPostSave(post.id)}
                  className={`hover:bg-hub-primary-soft ml-auto flex size-9 items-center justify-center rounded-lg transition-colors ${
                    post.savedByMe
                      ? "text-hub-brand-mark"
                      : "text-hub-muted hover:text-hub-brand-mark"
                  }`}
                  aria-label={post.savedByMe ? "Unsave post" : "Save post"}
                >
                  <Bookmark
                    size={17}
                    strokeWidth={1.9}
                    fill={post.savedByMe ? "currentColor" : "none"}
                  />
                </button>
              </div>

              {/* Comments */}
              {commentPostId === post.id && (
                <div className="border-hub-divider-soft bg-hub-canvas border-t">
                  {/* Existing comments */}
                  {(post.comments ?? []).length > 0 && (
                    <div className="space-y-3 px-4 py-3 sm:px-5">
                      {(post.comments ?? []).map((item) => {
                        const commentAuthor =
                          item.authorId === "alex"
                            ? state.profile.name
                            : (demoPeople.find(
                                (person) => person.id === item.authorId,
                              )?.name ?? "ConnectHub member")

                        return (
                          <div
                            key={item.id}
                            className="flex items-start gap-2.5"
                          >
                            <Avatar
                              name={commentAuthor}
                              size="sm"
                              className="bg-hub-primary-soft text-hub-primary-hover mt-0.5"
                            />

                            <div className="border-hub-border-subtle bg-hub-surface min-w-0 flex-1 rounded-xl border px-3 py-2">
                              <p className="text-hub-ink text-[11px] font-bold">
                                {commentAuthor}
                              </p>
                              <p className="text-hub-body mt-1 text-xs leading-5 break-words">
                                {item.text}
                              </p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  {/* Add a comment */}
                  <div className="flex items-center gap-2 px-4 py-3 sm:px-5">
                    <Avatar
                      name={state.profile.name}
                      size="sm"
                      className="bg-hub-primary-soft text-hub-primary-hover"
                    />

                    <input
                      value={comment}
                      onChange={(event) => setComment(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault()
                          submitComment(post.id)
                        }
                      }}
                      maxLength={280}
                      placeholder="Write a comment..."
                      aria-label="Write a comment"
                      className="border-hub-border bg-hub-surface text-hub-ink placeholder:text-hub-placeholder focus:border-hub-accent focus:ring-hub-primary-soft h-9 min-w-0 flex-1 rounded-lg border px-3 text-xs transition outline-none focus:ring-2"
                    />

                    <button
                      type="button"
                      onClick={() => submitComment(post.id)}
                      disabled={!comment.trim()}
                      className="bg-hub-primary hover:bg-hub-primary-hover flex size-9 shrink-0 items-center justify-center rounded-lg text-white transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label="Send comment"
                    >
                      <Send size={14} />
                    </button>
                  </div>
                </div>
              )}
            </article>
          )
        })}

        {state.socialPosts.length === 0 && (
          <div className="border-hub-border bg-hub-surface rounded-2xl border px-6 py-12 text-center shadow-[0_3px_16px_rgba(48,24,75,0.035)]">
            <div className="bg-hub-primary-soft text-hub-brand-mark mx-auto flex size-12 items-center justify-center rounded-2xl">
              <MessageCircle size={21} />
            </div>
            <h3 className="text-hub-ink mt-4 text-sm font-bold">
              Your feed starts here
            </h3>
            <p className="text-hub-muted mx-auto mt-1 max-w-[230px] text-xs leading-5">
              Share a moment or connect with people to see what&apos;s
              happening.
            </p>
          </div>
        )}
      </div>

      {/* Story viewer */}
      {activeStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Story viewer"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1D1428]/95 p-3 backdrop-blur-sm"
        >
          <div className="relative h-[min(82vh,720px)] w-full max-w-[390px] overflow-hidden rounded-2xl bg-[#251638] shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeStory.imageUrl}
              alt=""
              className="size-full object-cover"
            />

            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />

            <div className="absolute top-3 right-3 left-3 flex gap-1">
              {demoStories.map((story, index) => (
                <span
                  key={story.id}
                  className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/35"
                >
                  <span
                    className={`bg-hub-surface block h-full rounded-full ${
                      index <= (storyIndex ?? 0) ? "w-full" : "w-0"
                    }`}
                  />
                </span>
              ))}
            </div>

            <div className="absolute top-7 right-14 left-4 flex items-center gap-2 text-white">
              {(() => {
                const person = demoPeople.find(
                  (item) => item.id === activeStory.personId,
                )

                return person ? (
                  <Avatar
                    name={person.name}
                    size="sm"
                    className={person.color}
                  />
                ) : null
              })()}

              <span className="text-xs font-semibold">
                {
                  demoPeople.find((item) => item.id === activeStory.personId)
                    ?.name
                }
              </span>

              <span className="text-[10px] text-white/70">now</span>
            </div>

            <button
              type="button"
              aria-label="Close story"
              onClick={() => setStoryIndex(null)}
              className="absolute top-6 right-3 flex size-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15"
            >
              <X size={20} />
            </button>

            <div className="absolute right-5 bottom-6 left-5">
              <p className="text-sm leading-6 font-semibold text-white drop-shadow">
                {activeStory.caption}
              </p>
            </div>

            <button
              type="button"
              aria-label="Previous story"
              onClick={() =>
                setStoryIndex(
                  (storyIndex ?? 0) === 0
                    ? demoStories.length - 1
                    : (storyIndex ?? 0) - 1,
                )
              }
              className="absolute top-1/2 left-2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white transition-colors hover:bg-black/50"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              aria-label="Next story"
              onClick={() =>
                setStoryIndex(((storyIndex ?? 0) + 1) % demoStories.length)
              }
              className="absolute top-1/2 right-2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white transition-colors hover:bg-black/50"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

function ArrowUpRightIcon() {
  return <ChevronRight size={14} className="text-hub-brand-mark" />
}
