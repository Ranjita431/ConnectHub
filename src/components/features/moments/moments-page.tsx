"use client"

import { useRef, useState, type FormEvent } from "react"
import {
  Heart,
  MessageCircle,
  Pause,
  Play,
  Send,
  Share2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react"
import { Avatar } from "@/components/ui/avatar"
import { demoMoments, demoPeople } from "@/lib/demo-platform"
import { useDemoPlatform } from "@/lib/demo-platform-state"

export function MomentsPage() {
  const { state, actions } = useDemoPlatform()

  const [muted, setMuted] = useState(true)
  const [playingId, setPlayingId] = useState<string | null>(null)
  const [activeCommentsMomentId, setActiveCommentsMomentId] = useState<
    string | null
  >(null)
  const [commentText, setCommentText] = useState("")
  const [shareMessage, setShareMessage] = useState<string | null>(null)

  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})

  const activeComments = state.momentComments.filter(
    (comment) => comment.momentId === activeCommentsMomentId,
  )

  async function togglePlayback(id: string) {
    const video = videoRefs.current[id]
    if (!video) return

    if (!video.paused) {
      video.pause()
      setPlayingId(null)
      return
    }

    try {
      await video.play()
      setPlayingId(id)
    } catch {
      setPlayingId(null)
    }
  }

  function handleCommentSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const text = commentText.trim()

    if (!text || !activeCommentsMomentId) return

    actions.addMomentComment(activeCommentsMomentId, text)
    setCommentText("")
  }

  async function handleShare(momentId: string) {
    const shareUrl = `${window.location.origin}/moments#${momentId}`

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Check out this moment on ConnectHub",
          text: "I thought you might enjoy this moment!",
          url: shareUrl,
        })
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl)
        setShareMessage("Moment link copied!")
      } else {
        setShareMessage("Sharing is not supported in this browser.")
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return
      setShareMessage("Unable to share this moment.")
    }
  }

  return (
    <div className="mx-auto w-full max-w-[720px]">
      <header className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-hub-brand-mark text-[10px] font-semibold tracking-[0.16em] uppercase">
            Short stories
          </p>
          <h1 className="editorial-heading text-hub-ink mt-1 text-2xl">
            Moments
          </h1>
          <p className="text-hub-muted mt-1 text-xs">
            Little moments, shared with your community.
          </p>
        </div>

        <span className="text-hub-muted text-[10px]">
          {demoMoments.length} moments
        </span>
      </header>

      <div className="bg-hub-night relative h-[calc(100vh-160px)] min-h-[480px] snap-y snap-mandatory overflow-y-auto rounded-[2rem]">
        {demoMoments.map((moment) => {
          const creator = demoPeople.find(
            (person) => person.id === moment.creatorId,
          )

          if (!creator) return null

          const isPlaying = playingId === moment.id
          const isLiked = state.likedMomentIds.includes(moment.id)

          const commentCount =
            moment.commentCount +
            state.momentComments.filter(
              (comment) => comment.momentId === moment.id,
            ).length

          return (
            <article
              id={moment.id}
              key={moment.id}
              className="relative h-full min-h-full snap-start snap-always overflow-hidden"
            >
              <video
                ref={(element) => {
                  videoRefs.current[moment.id] = element
                }}
                className="size-full object-cover"
                src={moment.videoUrl}
                poster={moment.posterUrl}
                muted={muted}
                loop
                playsInline
                preload="metadata"
                onPause={() =>
                  setPlayingId((current) =>
                    current === moment.id ? null : current,
                  )
                }
              />

              <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/40 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/80 to-transparent" />

              <button
                type="button"
                onClick={() => togglePlayback(moment.id)}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="hover:bg-hub-primary/80 absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white opacity-90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {isPlaying ? (
                  <Pause size={24} />
                ) : (
                  <Play size={24} fill="currentColor" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setMuted((current) => !current)}
                aria-label={muted ? "Turn sound on" : "Mute sound"}
                className="hover:bg-hub-primary/80 absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full bg-black/35 text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>

              <div className="absolute right-20 bottom-5 left-5 text-white">
                <div className="mb-3 flex items-center gap-2">
                  <Avatar
                    name={creator.name}
                    size="sm"
                    className={creator.color}
                  />
                  <span className="text-xs font-semibold">
                    @{creator.name.toLowerCase().replace(" ", "")}
                  </span>
                </div>

                <p className="max-w-md text-sm leading-6">{moment.caption}</p>
              </div>

              <div className="absolute right-4 bottom-5 z-10 flex flex-col items-center gap-4 text-white">
                <button
                  type="button"
                  aria-pressed={isLiked}
                  aria-label={isLiked ? "Unlike moment" : "Like moment"}
                  onClick={() => actions.toggleMomentLike(moment.id)}
                  className="flex flex-col items-center gap-1"
                >
                  <span className="hover:bg-hub-primary/80 flex size-11 items-center justify-center rounded-full bg-black/35 transition-colors">
                    <Heart
                      size={20}
                      fill={isLiked ? "currentColor" : "none"}
                      className={isLiked ? "text-[#FFB7D0]" : "text-white"}
                    />
                  </span>
                  <span className="text-[10px]">
                    {moment.likeCount + (isLiked ? 1 : 0)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveCommentsMomentId(moment.id)
                    setCommentText("")
                  }}
                  className="flex flex-col items-center gap-1"
                  aria-label="View comments"
                >
                  <span className="hover:bg-hub-primary/80 flex size-11 items-center justify-center rounded-full bg-black/35 transition-colors">
                    <MessageCircle size={20} />
                  </span>
                  <span className="text-[10px]">{commentCount}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleShare(moment.id)}
                  className="flex flex-col items-center gap-1"
                  aria-label="Share moment"
                >
                  <span className="hover:bg-hub-primary/80 flex size-11 items-center justify-center rounded-full bg-black/35 transition-colors">
                    <Share2 size={20} />
                  </span>
                  <span className="text-[10px]">Share</span>
                </button>
              </div>

              {shareMessage && (
                <div className="bg-hub-surface text-hub-ink absolute top-16 left-1/2 z-20 -translate-x-1/2 rounded-full px-4 py-2 text-xs font-medium shadow-lg">
                  {shareMessage}
                  <button
                    type="button"
                    aria-label="Dismiss message"
                    onClick={() => setShareMessage(null)}
                    className="text-hub-brand-mark ml-2"
                  >
                    <X size={12} className="inline" />
                  </button>
                </div>
              )}

              {activeCommentsMomentId === moment.id && (
                <div className="absolute inset-0 z-30 flex items-end justify-center bg-black/55 p-3 sm:items-center">
                  <section
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="moment-comments-title"
                    className="bg-hub-surface flex max-h-[75%] w-full max-w-[440px] flex-col overflow-hidden rounded-[1.5rem] shadow-2xl"
                  >
                    <header className="border-hub-border flex items-center justify-between border-b px-5 py-4">
                      <div>
                        <h2
                          id="moment-comments-title"
                          className="text-hub-ink text-sm font-bold"
                        >
                          Comments
                        </h2>
                        <p className="text-hub-muted mt-0.5 text-[11px]">
                          {commentCount} comments on this moment
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveCommentsMomentId(null)}
                        aria-label="Close comments"
                        className="bg-hub-primary-soft text-hub-brand-mark hover:bg-hub-primary-hover-wash flex size-9 items-center justify-center rounded-full transition-colors"
                      >
                        <X size={18} />
                      </button>
                    </header>

                    <div className="min-h-24 flex-1 space-y-4 overflow-y-auto px-5 py-4">
                      {activeComments.length === 0 ? (
                        <div className="flex min-h-32 flex-col items-center justify-center text-center">
                          <span className="bg-hub-primary-soft text-hub-primary-mid mb-3 flex size-12 items-center justify-center rounded-full">
                            <MessageCircle size={21} />
                          </span>
                          <p className="text-hub-ink text-sm font-semibold">
                            No comments yet
                          </p>
                          <p className="text-hub-muted mt-1 text-xs">
                            Start the conversation!
                          </p>
                        </div>
                      ) : (
                        activeComments.map((comment) => {
                          const author = demoPeople.find(
                            (person) => person.id === comment.authorId,
                          )

                          const authorName = author?.name ?? "You"

                          return (
                            <div
                              key={comment.id}
                              className="flex items-start gap-3"
                            >
                              <Avatar
                                name={authorName}
                                size="sm"
                                className={author?.color}
                              />

                              <div className="bg-hub-surface-warm min-w-0 flex-1 rounded-2xl px-3.5 py-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="text-hub-ink text-xs font-bold">
                                    {authorName}
                                  </span>
                                  <span className="text-hub-placeholder text-[10px]">
                                    {comment.createdAt}
                                  </span>
                                </div>
                                <p className="text-hub-body mt-1 text-xs leading-5 break-words">
                                  {comment.text}
                                </p>
                              </div>
                            </div>
                          )
                        })
                      )}
                    </div>

                    <form
                      onSubmit={handleCommentSubmit}
                      className="border-hub-border flex items-center gap-2 border-t p-4"
                    >
                      <input
                        type="text"
                        value={commentText}
                        onChange={(event) => setCommentText(event.target.value)}
                        placeholder="Write a comment..."
                        maxLength={500}
                        aria-label="Write a comment"
                        className="border-hub-border-control bg-hub-primary-wash text-hub-ink focus:border-hub-focus focus:ring-hub-focus/10 h-11 min-w-0 flex-1 rounded-full border px-4 text-xs transition outline-none focus:ring-2"
                      />

                      <button
                        type="submit"
                        disabled={!commentText.trim()}
                        aria-label="Send comment"
                        className="from-hub-primary-strong to-hub-primary-hover flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Send size={16} />
                      </button>
                    </form>
                  </section>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
