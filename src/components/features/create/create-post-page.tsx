"use client"

import { ChangeEvent, FormEvent, useState } from "react"
import { useRouter } from "next/navigation"
import { ImagePlus, MapPin, Send, X } from "lucide-react"
import { Avatar } from "@/components/ui/avatar"
import { useDemoPlatform } from "@/lib/demo-platform-state"

export function CreatePostPage() {
  const router = useRouter()
  const { state, actions } = useDemoPlatform()
  const [caption, setCaption] = useState("")
  const [location, setLocation] = useState("")
  const [previews, setPreviews] = useState<string[]>([])
  const [error, setError] = useState("")

  function handleImages(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []).slice(0, 4)
    if (!files.length) return
    const nextPreviews = files.map((file) => URL.createObjectURL(file))
    setPreviews((current) => [...current, ...nextPreviews].slice(0, 4))
  }

  function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!caption.trim() && previews.length === 0) {
      setError("Add a caption or at least one image.")
      return
    }
    const message = [caption.trim(), location.trim() ? `📍 ${location.trim()}` : ""]
      .filter(Boolean)
      .join("\n")
    actions.createSocialPost(message, previews)
    router.push("/home")
  }

  return (
    <div className="mx-auto w-full max-w-[980px]">
      <header className="mb-5">
        <p className="text-[10px] font-semibold tracking-[0.16em] text-hub-primary-mid uppercase">
          Share a moment
        </p>
        <h1 className="editorial-heading mt-1 text-3xl text-hub-title">Create post</h1>
      </header>

      <form
        onSubmit={publish}
        className="grid overflow-hidden rounded-2xl border border-hub-border bg-white md:grid-cols-[minmax(0,1fr)_320px]"
      >
        <section className="min-h-[420px] border-b border-hub-divider-soft bg-hub-surface-soft p-4 md:border-r md:border-b-0">
          {previews.length > 0 ? (
            <div className={`grid h-full min-h-[388px] gap-2 ${previews.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
              {previews.map((preview, index) => (
                <div key={preview} className="relative min-h-40 overflow-hidden rounded-xl bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={preview} alt={`Selected upload ${index + 1}`} className="size-full object-cover" />
                  <button
                    type="button"
                    aria-label={`Remove image ${index + 1}`}
                    onClick={() => setPreviews((current) => current.filter((item) => item !== preview))}
                    className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-black/60 text-white"
                  >
                    <X size={15} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <label className="flex h-full min-h-[388px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-hub-primary-border bg-white text-hub-primary">
              <span className="flex size-12 items-center justify-center rounded-full bg-hub-primary-wash">
                <ImagePlus size={22} />
              </span>
              <span className="mt-3 text-sm font-semibold">Choose photos</span>
              <span className="mt-1 text-xs text-hub-muted">Up to 4 images</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImages}
                className="sr-only"
              />
            </label>
          )}
        </section>

        <section className="p-5">
          <div className="flex items-center gap-3">
            <Avatar
              name={state.profile.name}
              size="md"
              className="bg-hub-avatar-lavender text-hub-avatar-lavender-ink"
            />
            <p className="text-sm font-semibold text-hub-heading">{state.profile.name}</p>
          </div>

          <label className="mt-5 block text-xs font-semibold text-hub-body-muted">
            Caption
            <textarea
              value={caption}
              onChange={(event) => {
                setCaption(event.target.value)
                setError("")
              }}
              maxLength={280}
              rows={5}
              placeholder="Write a caption or add hashtags..."
              className="mt-2 w-full resize-none rounded-xl border border-hub-border-control bg-hub-input-surface px-3 py-3 text-sm font-normal leading-6 text-hub-ink outline-none focus:border-hub-primary-light focus:ring-3 focus:ring-hub-accent/10"
            />
          </label>
          <div className="mt-1 text-right text-[10px] text-hub-placeholder">
            {caption.length}/280
          </div>

          <label className="mt-3 block text-xs font-semibold text-hub-body-muted">
            Location
            <div className="relative mt-2">
              <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-hub-muted" />
              <input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Add location"
                className="h-10 w-full rounded-xl border border-hub-border-control bg-hub-input-surface pl-9 pr-3 text-sm font-normal text-hub-ink outline-none focus:border-hub-primary-light"
              />
            </div>
          </label>

          {error && <p role="alert" className="mt-4 text-xs text-hub-danger">{error}</p>}

          <div className="mt-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => router.push("/home")}
              className="min-h-10 flex-1 rounded-full border border-hub-border px-4 text-xs font-semibold text-hub-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full bg-hub-primary px-4 text-xs font-semibold text-white"
            >
              <Send size={14} />
              Publish
            </button>
          </div>
        </section>
      </form>
    </div>
  )
}
