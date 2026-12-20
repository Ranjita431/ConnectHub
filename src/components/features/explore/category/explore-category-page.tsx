"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Bookmark, Heart } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { ExploreCategory } from "@/lib/explore-categories"
import {
  exploreCategoryItems,
  getExploreCategoryItems,
  type ExploreCategoryItem,
} from "@/lib/explore-category-content"

const LIKES_KEY = "connecthub-category-likes"
const SAVES_KEY = "connecthub-category-saves"
const ALL_CATEGORY_ITEM_IDS = new Set(
  exploreCategoryItems.map((item) => item.id),
)

type StoredState = {
  likes: Set<string>
  saves: Set<string>
}

function readStoredIds(key: string) {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(key) ?? "[]")

    if (!Array.isArray(stored)) return new Set<string>()

    return new Set(
      stored.filter(
        (id): id is string =>
          typeof id === "string" && ALL_CATEGORY_ITEM_IDS.has(id),
      ),
    )
  } catch {
    return new Set<string>()
  }
}

type CategoryPageProps = {
  category: ExploreCategory
}

export function ExploreCategoryPage({ category }: CategoryPageProps) {
  const items = getExploreCategoryItems(category.slug)
  const [storedState, setStoredState] = useState<StoredState | null>(null)
  const [selectedItem, setSelectedItem] = useState<ExploreCategoryItem | null>(
    null,
  )

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setStoredState({
        likes: readStoredIds(LIKES_KEY),
        saves: readStoredIds(SAVES_KEY),
      })
    })

    return () => cancelAnimationFrame(frame)
  }, [category.slug])

  useEffect(() => {
    if (!storedState) return

    try {
      localStorage.setItem(LIKES_KEY, JSON.stringify([...storedState.likes]))
      localStorage.setItem(SAVES_KEY, JSON.stringify([...storedState.saves]))
    } catch {
      // Keep the page usable if browser storage is unavailable.
    }
  }, [storedState])

  function toggleItemState(itemId: string, stateKey: "likes" | "saves") {
    setStoredState((current) => {
      if (!current) return current

      const updated = new Set(current[stateKey])

      if (updated.has(itemId)) {
        updated.delete(itemId)
      } else {
        updated.add(itemId)
      }

      return { ...current, [stateKey]: updated }
    })
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <div className="space-y-5">
        <Link
          href="/explore"
          className="text-hub-muted hover:text-hub-primary inline-flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back to Explore
        </Link>

        <div className="border-hub-border from-hub-primary-soft/70 via-hub-surface to-hub-surface relative overflow-hidden rounded-3xl border bg-gradient-to-br p-6 sm:p-9">
          <div className="bg-hub-primary/10 pointer-events-none absolute -top-16 -right-12 size-56 rounded-full blur-3xl" />
          <div className="relative max-w-2xl space-y-3">
            <p className="text-hub-primary text-xs font-semibold tracking-[0.2em] uppercase">
              Explore your interests
            </p>
            <h1 className="text-hub-ink text-3xl font-semibold tracking-tight sm:text-4xl">
              {category.name}
            </h1>
            <p className="text-hub-muted max-w-xl text-sm leading-7 sm:text-base">
              {category.description}
            </p>
            <p className="text-hub-muted pt-2 text-xs">
              {items.length} curated discoveries to explore
            </p>
          </div>
        </div>
      </div>

      <section aria-label={`${category.name} content`}>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-hub-ink text-xl font-semibold">
              Discover something inspiring
            </h2>
            <p className="text-hub-muted mt-1 text-sm">
              Ideas, guides, and stories from the community.
            </p>
          </div>
        </div>

        <div className="columns-1 gap-5 sm:columns-2 xl:columns-3">
          {items.map((item, index) => {
            const liked = storedState?.likes.has(item.id) ?? false
            const saved = storedState?.saves.has(item.id) ?? false

            return (
              <article
                key={item.id}
                className="border-hub-border bg-hub-surface mb-5 break-inside-avoid overflow-hidden rounded-2xl border shadow-sm transition-shadow hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="group focus-visible:ring-hub-primary block w-full text-left focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                  aria-label={`Open ${item.title}`}
                >
                  <div className="bg-hub-primary-soft relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading={index > 2 ? "lazy" : "eager"}
                      className="h-auto max-h-[440px] min-h-48 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="bg-hub-surface/90 text-hub-ink absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-medium shadow-sm">
                      {item.contentType}
                    </span>
                  </div>

                  <div className="space-y-2 p-4">
                    <h3 className="text-hub-ink leading-snug font-semibold">
                      {item.title}
                    </h3>
                    <p className="text-hub-muted line-clamp-3 text-sm leading-6">
                      {item.description}
                    </p>
                  </div>
                </button>

                <div className="border-hub-border flex items-center justify-between border-t px-4 py-3">
                  <p className="text-hub-muted min-w-0 truncate text-xs">
                    By{" "}
                    <span className="text-hub-ink font-medium">
                      {item.creatorName}
                    </span>
                  </p>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => toggleItemState(item.id, "likes")}
                      disabled={!storedState}
                      aria-label={liked ? "Unlike this item" : "Like this item"}
                      aria-pressed={liked}
                      className={`hover:bg-hub-primary-soft focus-visible:ring-hub-primary rounded-full p-2 transition-colors focus-visible:ring-2 focus-visible:outline-none ${
                        liked ? "text-rose-500" : "text-hub-muted"
                      }`}
                    >
                      <Heart
                        className="size-4"
                        fill={liked ? "currentColor" : "none"}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleItemState(item.id, "saves")}
                      disabled={!storedState}
                      aria-label={
                        saved ? "Remove saved item" : "Save this item"
                      }
                      aria-pressed={saved}
                      className={`hover:bg-hub-primary-soft focus-visible:ring-hub-primary rounded-full p-2 transition-colors focus-visible:ring-2 focus-visible:outline-none ${
                        saved ? "text-hub-primary" : "text-hub-muted"
                      }`}
                    >
                      <Bookmark
                        className="size-4"
                        fill={saved ? "currentColor" : "none"}
                      />
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <Dialog
        open={Boolean(selectedItem)}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null)
        }}
      >
        <DialogContent className="border-hub-border bg-hub-surface max-h-[90vh] max-w-3xl overflow-y-auto p-3 sm:p-5">
          {selectedItem && (
            <>
              <DialogHeader className="pr-8">
                <DialogTitle className="text-hub-ink">
                  {selectedItem.title}
                </DialogTitle>
                <DialogDescription>
                  {selectedItem.contentType} · By {selectedItem.creatorName}
                </DialogDescription>
              </DialogHeader>

              <div className="bg-hub-primary-soft overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  className="max-h-[60vh] w-full object-contain"
                />
              </div>

              <p className="text-hub-muted text-sm leading-7">
                {selectedItem.description}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleItemState(selectedItem.id, "likes")}
                  disabled={!storedState}
                  aria-pressed={
                    storedState?.likes.has(selectedItem.id) ?? false
                  }
                  className="border-hub-border text-hub-ink hover:bg-hub-primary-soft inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors"
                >
                  <Heart
                    className={`size-4 ${
                      storedState?.likes.has(selectedItem.id)
                        ? "fill-rose-500 text-rose-500"
                        : ""
                    }`}
                  />
                  Like
                </button>
                <button
                  type="button"
                  onClick={() => toggleItemState(selectedItem.id, "saves")}
                  disabled={!storedState}
                  aria-pressed={
                    storedState?.saves.has(selectedItem.id) ?? false
                  }
                  className="border-hub-border text-hub-ink hover:bg-hub-primary-soft inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors"
                >
                  <Bookmark
                    className={`size-4 ${
                      storedState?.saves.has(selectedItem.id)
                        ? "fill-hub-primary text-hub-primary"
                        : ""
                    }`}
                  />
                  Save
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
