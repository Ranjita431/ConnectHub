"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import {
  Cat,
  Heart,
  MessageCircle,
  Music2,
  Pause,
  Play,
  Send,
  Share2,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react"
import { Avatar } from "@/components/ui/avatar"
import { demoPeople } from "@/lib/demo-platform"
import { useDemoPlatform } from "@/lib/demo-platform-state"

type ReelItem = {
  id: string
  videoUrl: string
  creator: string
  handle: string
  color: string
  caption: string
  audio: string
  likes: number
  comments: number
  tag: string
}

const catReels: ReelItem[] = [
  {
    id: "reel-cat-laser",
    videoUrl: "/videos/cat-laser.mp4",
    creator: "Mochi",
    handle: "mochi.the.cat",
    color: "bg-rose-100",
    caption: "Tiny paws, big main-character energy. ðŸ¾",
    audio: "Original audio Â· Mochi",
    likes: 2480,
    comments: 38,
    tag: "PLAYFUL",
  },
  {
    id: "reel-cat-explorer",
    videoUrl: "/videos/cat-explorer.mp4",
    creator: "Luna",
    handle: "little.luna",
    color: "bg-violet-100",
    caption: "Just a little explorer discovering the world. ðŸŒ·",
    audio: "Soft moments Â· Luna",
    likes: 1850,
    comments: 24,
    tag: "CUTE MOMENT",
  },
  {
    id: "reel-cat-sailor",
    videoUrl: "/videos/cat-sailor.mp4",
    creator: "Miso",
    handle: "miso.daily",
    color: "bg-amber-100",
    caption: "POV: you have absolutely no responsibilities. ðŸ˜¹",
    audio: "Original audio Â· Miso",
    likes: 3210,
    comments: 61,
    tag: "FAN FAVORITE",
  },
  {
    id: "reel-cat-sunshine",
    videoUrl: "/videos/cat-sunshine.mp4",
    creator: "Peaches",
    handle: "peaches.and.paws",
    color: "bg-pink-100",
    caption: "A little dose of softness for your day. â˜ï¸",
    audio: "Dreamy days Â· Peaches",
    likes: 2940,
    comments: 45,
    tag: "FEEL GOOD",
  },
]

export function ReelsPage() {
  const { state, actions } = useDemoPlatform()

  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})
  const [muted, setMuted] = useState(true)
  const [playingId, setPlayingId] = useState<string | null>(null)
  const [activeCommentsId, setActiveCommentsId] = useState<string | null>(null)
  const [commentText, setCommentText] = useState("")
  const [shareMessage, setShareMessage] = useState<string | null>(null)

  useEffect(() => {
    const videos = Object.entries(videoRefs.current).filter(
      ([, video]) => video !== null,
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement
          const reelId = video.dataset.reelId

          if (!reelId) return

          if (entry.isIntersecting && entry.intersectionRatio >= 0.65) {
            Object.entries(videoRefs.current).forEach(
              ([otherId, otherVideo]) => {
                if (otherVideo && otherId !== reelId) {
                  otherVideo.pause()
                }
              },
            )

            if (activeCommentsId === reelId) {
              video.pause()
              return
            }

            video.muted = muted

            void video.play().then(
              () => setPlayingId(reelId),
              () => setPlayingId(null),
            )
          } else {
            video.pause()
          }
        })
      },
      { threshold: [0, 0.65, 1] },
    )

    videos.forEach(([, video]) => {
      if (video) observer.observe(video)
    })

    return () => observer.disconnect()
  }, [muted, activeCommentsId])

  const activeComments = state.reelComments.filter(
    (comment) => comment.reelId === activeCommentsId,
  )

  async function togglePlayback(reelId: string) {
    const video = videoRefs.current[reelId]
    if (!video) return

    if (!video.paused) {
      video.pause()
      setPlayingId(null)
      return
    }

    Object.entries(videoRefs.current).forEach(([otherId, otherVideo]) => {
      if (otherVideo && otherId !== reelId) otherVideo.pause()
    })

    try {
      video.muted = muted
      await video.play()
      setPlayingId(reelId)
    } catch {
      setPlayingId(null)
    }
  }

  function toggleSound() {
    const nextMuted = !muted
    setMuted(nextMuted)

    Object.values(videoRefs.current).forEach((video) => {
      if (video) video.muted = nextMuted
    })
  }

  function handleCommentSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const text = commentText.trim()
    if (!text || !activeCommentsId) return

    actions.addReelComment(activeCommentsId, text)
    setCommentText("")
  }

  async function handleShare(reel: ReelItem) {
    const shareUrl = `${window.location.origin}/reels#${reel.id}`

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Watch this cute reel on ConnectHub",
          text: reel.caption,
          url: shareUrl,
        })
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl)
        setShareMessage("Reel link copied!")
      } else {
        setShareMessage("Sharing is not supported in this browser.")
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return
      setShareMessage("Unable to share this reel.")
    }
  }

  return (
    <div className="mx-auto w-full max-w-[1180px] px-1 pb-8 sm:px-3">
      <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-hub-brand-mark mb-1 flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] uppercase">
            <Sparkles size={13} />A little joy in every scroll
          </div>
          <h1 className="editorial-heading text-hub-ink text-3xl">Reels</h1>
          <p className="text-hub-muted mt-1 text-sm">
            Cute clips, funny paws, and tiny moments worth replaying.
          </p>
        </div>

        <div className="border-hub-border bg-hub-surface text-hub-brand-mark flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold shadow-sm">
          <Cat size={15} />
          Cat video collection
        </div>
      </header>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
        <section className="flex justify-center">
          <div className="relative h-[min(76vh,780px)] min-h-[540px] w-full max-w-[440px] snap-y snap-mandatory [scrollbar-width:none] overflow-y-auto overscroll-contain rounded-[2rem] bg-[#170E20] shadow-[0_20px_65px_rgba(40,22,65,0.20)] [&::-webkit-scrollbar]:hidden">
            {catReels.map((reel) => {
              const isLiked = state.likedReelIds.includes(reel.id)
              const isPlaying = playingId === reel.id
              const commentCount =
                reel.comments +
                state.reelComments.filter(
                  (comment) => comment.reelId === reel.id,
                ).length

              return (
                <article
                  key={reel.id}
                  id={reel.id}
                  className="relative h-full min-h-full snap-start snap-always overflow-hidden bg-[#170E20]"
                >
                  <video
                    ref={(element) => {
                      videoRefs.current[reel.id] = element
                    }}
                    data-reel-id={reel.id}
                    src={reel.videoUrl}
                    className="size-full object-cover"
                    muted={muted}
                    loop
                    playsInline
                    preload="metadata"
                    onPlay={() => setPlayingId(reel.id)}
                    onPause={() =>
                      setPlayingId((current) =>
                        current === reel.id ? null : current,
                      )
                    }
                    onError={() =>
                      setShareMessage("This video could not be loaded.")
                    }
                  />

                  <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/50 to-transparent" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  <div className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[9px] font-bold tracking-[0.15em] text-white backdrop-blur-md">
                    {reel.tag}
                  </div>

                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-label={muted ? "Turn sound on" : "Mute sound"}
                    className="absolute top-3 right-3 z-10 flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md transition hover:bg-[#6E19C6]"
                  >
                    {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>

                  <button
                    type="button"
                    onClick={() => togglePlayback(reel.id)}
                    aria-label={isPlaying ? "Pause reel" : "Play reel"}
                    className={`absolute top-1/2 left-1/2 z-10 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white shadow-lg backdrop-blur-sm transition ${
                      isPlaying
                        ? "scale-90 opacity-0 hover:opacity-100"
                        : "scale-100 opacity-100"
                    }`}
                  >
                    {isPlaying ? (
                      <Pause size={25} />
                    ) : (
                      <Play size={25} fill="currentColor" />
                    )}
                  </button>

                  <div className="absolute right-[76px] bottom-6 left-5 z-10 text-white">
                    <div className="mb-3 flex items-center gap-2.5">
                      <Avatar
                        name={reel.creator}
                        size="md"
                        className={`${reel.color} text-[#70409A]`}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold">{reel.creator}</p>
                        <p className="text-[10px] text-white/75">
                          @{reel.handle}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="ml-1 rounded-full border border-white/60 px-3 py-1 text-[10px] font-semibold transition hover:bg-white hover:text-[#281641]"
                      >
                        Follow
                      </button>
                    </div>

                    <p className="max-w-[300px] text-sm leading-6 text-white">
                      {reel.caption}
                    </p>

                    <div className="mt-3 flex items-center gap-2 text-[10px] text-white/80">
                      <Music2 size={13} />
                      <span className="truncate">{reel.audio}</span>
                    </div>
                  </div>

                  <div className="absolute right-3 bottom-6 z-10 flex flex-col items-center gap-5 text-white">
                    <button
                      type="button"
                      aria-pressed={isLiked}
                      aria-label={isLiked ? "Unlike reel" : "Like reel"}
                      onClick={() => actions.toggleReelLike(reel.id)}
                      className="flex flex-col items-center gap-1"
                    >
                      <span className="flex size-11 items-center justify-center rounded-full bg-black/35 backdrop-blur-md transition hover:scale-110 hover:bg-[#6E19C6]">
                        <Heart
                          size={23}
                          fill={isLiked ? "currentColor" : "none"}
                          className={isLiked ? "text-[#FF9DC5]" : "text-white"}
                        />
                      </span>
                      <span className="text-[10px] font-semibold">
                        {(reel.likes + (isLiked ? 1 : 0)).toLocaleString()}
                      </span>
                    </button>

                    <button
                      type="button"
                      aria-label="View reel comments"
                      onClick={() => {
                        videoRefs.current[reel.id]?.pause()
                        setActiveCommentsId(reel.id)
                        setCommentText("")
                      }}
                      className="flex flex-col items-center gap-1"
                    >
                      <span className="flex size-11 items-center justify-center rounded-full bg-black/35 backdrop-blur-md transition hover:scale-110 hover:bg-[#6E19C6]">
                        <MessageCircle size={22} />
                      </span>
                      <span className="text-[10px] font-semibold">
                        {commentCount}
                      </span>
                    </button>

                    <button
                      type="button"
                      aria-label="Share reel"
                      onClick={() => handleShare(reel)}
                      className="flex flex-col items-center gap-1"
                    >
                      <span className="flex size-11 items-center justify-center rounded-full bg-black/35 backdrop-blur-md transition hover:scale-110 hover:bg-[#6E19C6]">
                        <Share2 size={21} />
                      </span>
                      <span className="text-[10px] font-semibold">Share</span>
                    </button>
                  </div>

                  {shareMessage && (
                    <div className="bg-hub-surface text-hub-ink absolute top-16 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold shadow-xl">
                      {shareMessage}
                      <button
                        type="button"
                        aria-label="Dismiss message"
                        onClick={() => setShareMessage(null)}
                      >
                        <X size={13} />
                      </button>
                    </div>
                  )}

                  {activeCommentsId === reel.id && (
                    <div className="absolute inset-0 z-40 flex items-end justify-center bg-black/60 p-3 sm:items-center">
                      <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="reel-comments-title"
                        className="bg-hub-surface flex max-h-[78%] w-full max-w-[420px] flex-col overflow-hidden rounded-[1.5rem] shadow-2xl"
                      >
                        <header className="border-hub-divider flex items-center justify-between border-b px-5 py-4">
                          <div>
                            <h2
                              id="reel-comments-title"
                              className="text-hub-ink text-sm font-bold"
                            >
                              Comments
                            </h2>
                            <p className="text-hub-muted mt-0.5 text-[11px]">
                              Join the conversation
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => setActiveCommentsId(null)}
                            aria-label="Close comments"
                            className="bg-hub-primary-soft text-hub-brand-mark flex size-9 items-center justify-center rounded-full"
                          >
                            <X size={18} />
                          </button>
                        </header>

                        <div className="min-h-28 flex-1 space-y-4 overflow-y-auto px-5 py-4">
                          {activeComments.length === 0 ? (
                            <div className="flex min-h-32 flex-col items-center justify-center text-center">
                              <MessageCircle
                                size={25}
                                className="text-hub-brand-mark mb-3"
                              />
                              <p className="text-hub-ink text-sm font-semibold">
                                No comments yet
                              </p>
                              <p className="text-hub-muted mt-1 text-xs">
                                Be the first to say something nice!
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
                                      <span className="text-hub-muted text-[10px]">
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
                          className="border-hub-divider flex items-center gap-2 border-t p-4"
                        >
                          <input
                            type="text"
                            value={commentText}
                            onChange={(event) =>
                              setCommentText(event.target.value)
                            }
                            placeholder="Write a comment..."
                            maxLength={500}
                            aria-label="Write a comment"
                            className="border-hub-border-control bg-hub-input-surface text-hub-ink focus:border-hub-primary-light focus:ring-hub-accent/10 h-11 min-w-0 flex-1 rounded-full border px-4 text-xs transition outline-none focus:ring-2"
                          />
                          <button
                            type="submit"
                            disabled={!commentText.trim()}
                            aria-label="Send comment"
                            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7C13DC] to-[#5710B4] text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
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
        </section>

        <aside className="hidden space-y-4 lg:block">
          <div className="border-hub-border bg-hub-surface overflow-hidden rounded-[1.6rem] border shadow-sm">
            <div className="bg-gradient-to-br from-[#7C13DC] to-[#A45BE8] p-5 text-white">
              <div className="mb-3 flex size-11 items-center justify-center rounded-2xl bg-white/20">
                <Cat size={24} />
              </div>
              <p className="text-[10px] font-bold tracking-[0.16em] text-white/75 uppercase">
                Your happy place
              </p>
              <h2 className="mt-1 text-xl font-bold">Paws & Play</h2>
              <p className="mt-2 text-xs leading-5 text-white/85">
                A collection of little furry moments to brighten your scroll.
              </p>
            </div>

            <div className="space-y-3 p-5">
              <p className="text-hub-ink text-xs font-bold">
                What&apos;s in the feed?
              </p>
              {[
                ["ðŸ¾", "Playful little paws"],
                ["ðŸŒ·", "Curious cat moments"],
                ["ðŸ˜¹", "Unexpected silliness"],
                ["â˜ï¸", "Soft and cozy vibes"],
              ].map(([emoji, label]) => (
                <div
                  key={label}
                  className="text-hub-muted flex items-center gap-3 text-xs"
                >
                  <span className="bg-hub-primary-wash flex size-8 items-center justify-center rounded-xl text-base">
                    {emoji}
                  </span>
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div className="border-hub-border bg-hub-primary-wash rounded-[1.6rem] border p-5">
            <div className="text-hub-brand-mark flex items-center gap-2">
              <Sparkles size={16} />
              <p className="text-xs font-bold">A little reminder</p>
            </div>
            <p className="text-hub-body mt-2 text-sm leading-6">
              Take a break, enjoy the tiny things, and let a cute cat make your
              day. ðŸ’œ
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
