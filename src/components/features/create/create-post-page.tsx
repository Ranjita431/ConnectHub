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
    const message = [
      caption.trim(),
      location.trim() ? `ðŸ“ ${location.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n")
    actions.createSocialPost(message, previews)
    router.push("/home")
  }

  return (
    <div className="mx-auto w-full max-w-[980px]">
      <header className="mb-5">
        <p className="text-hub-brand-mark text-[10px] font-semibold tracking-[0.16em] uppercase">
          Share a moment
        </p>
        <h1 className="editorial-heading text-hub-ink mt-1 text-3xl">
          Create post
        </h1>
      </header>

      <form
        onSubmit={publish}
        className="border-hub-border-control bg-hub-surface grid overflow-hidden rounded-2xl border shadow-[0_2px_14px_rgba(40,22,65,0.035)] md:grid-cols-[minmax(0,1fr)_320px]"
      >
        <section className="border-hub-border bg-hub-primary-wash min-h-[420px] border-b p-4 md:border-r md:border-b-0">
          {previews.length > 0 ? (
            <div
              className={`grid h-full min-h-[388px] gap-2 ${
                previews.length > 1 ? "grid-cols-2" : "grid-cols-1"
              }`}
            >
              {previews.map((preview, index) => (
                <div
                  key={preview}
                  className="bg-hub-surface relative min-h-40 overflow-hidden rounded-xl"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={preview}
                    alt={`Selected upload ${index + 1}`}
                    className="size-full object-cover"
                  />
                  <button
                    type="button"
                    aria-label={`Remove image ${index + 1}`}
                    onClick={() =>
                      setPreviews((current) =>
                        current.filter((item) => item !== preview),
                      )
                    }
                    className="bg-hub-night/75 hover:bg-hub-night-soft absolute top-2 right-2 flex size-8 items-center justify-center rounded-full text-white transition-colors"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <label className="border-hub-primary-border bg-hub-surface text-hub-brand-mark hover:bg-hub-primary-wash flex h-full min-h-[388px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed transition-colors">
              <span className="bg-hub-primary-soft flex size-12 items-center justify-center rounded-full">
                <ImagePlus size={22} aria-hidden="true" />
              </span>
              <span className="mt-3 text-sm font-semibold">Choose photos</span>
              <span className="text-hub-muted mt-1 text-xs">
                Up to 4 images
              </span>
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
              className="bg-hub-primary-soft text-hub-primary-hover"
            />
            <p className="text-hub-ink text-sm font-semibold">
              {state.profile.name}
            </p>
          </div>

          <label className="text-hub-muted mt-5 block text-xs font-semibold">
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
              className="border-hub-border-control bg-hub-primary-wash text-hub-ink placeholder:text-hub-placeholder focus:border-hub-primary focus:ring-hub-primary/10 mt-2 w-full resize-none rounded-xl border px-3 py-3 text-sm leading-6 font-normal transition-all outline-none focus:ring-3 motion-reduce:transition-none"
            />
          </label>

          <div className="text-hub-muted mt-1 text-right text-[10px]">
            {caption.length}/280
          </div>

          <label className="text-hub-muted mt-3 block text-xs font-semibold">
            Location
            <div className="relative mt-2">
              <MapPin
                size={15}
                className="text-hub-muted absolute top-1/2 left-3 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Add location"
                className="border-hub-border-control bg-hub-primary-wash text-hub-ink placeholder:text-hub-placeholder focus:border-hub-primary focus:ring-hub-primary/10 h-10 w-full rounded-xl border pr-3 pl-9 text-sm font-normal transition-all outline-none focus:ring-3 motion-reduce:transition-none"
              />
            </div>
          </label>

          {error && (
            <p role="alert" className="text-hub-danger mt-4 text-xs">
              {error}
            </p>
          )}

          <div className="mt-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => router.push("/home")}
              className="border-hub-border-control text-hub-muted hover:bg-hub-primary-wash min-h-10 flex-1 rounded-full border px-4 text-xs font-semibold transition-colors motion-reduce:transition-none"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-hub-primary text-hub-night-foreground hover:bg-hub-primary-hover focus-visible:outline-hub-focus flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full px-4 text-xs font-semibold shadow-[0_3px_12px_rgba(110,25,198,0.16)] transition-all duration-200 hover:shadow-[0_5px_16px_rgba(110,25,198,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
            >
              <Send size={14} aria-hidden="true" />
              Publish
            </button>
          </div>
        </section>
      </form>
    </div>
  )
}
