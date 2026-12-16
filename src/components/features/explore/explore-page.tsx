"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import {
  ArrowUpRight,
  Compass,
  Heart,
  Search,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  UsersRound,
  X,
} from "lucide-react"
import { EmptyState } from "@/components/feedback/empty-state"
import { CommunityCard } from "@/components/features/shared/community-card"
import { DemoNote } from "@/components/features/shared/demo-note"
import { PersonCard } from "@/components/features/shared/person-card"
import {
  SegmentedTabs,
  TabPanel,
} from "@/components/features/shared/segmented-tabs"
import { Badge } from "@/components/ui/badge"
import { demoInterests, demoPeople } from "@/lib/demo-platform"
import { createCategorySlug } from "@/lib/explore-categories"
import { useDemoPlatform } from "@/lib/demo-platform-state"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const GALLERY_LIKES_STORAGE_KEY = "connecthub-explore-gallery-likes"

const exploreTabs = [
  { id: "all", label: "Everything" },
  { id: "communities", label: "Communities" },
  { id: "people", label: "People" },
]

const galleryItems = [
  {
    id: "gallery-studio",
    url: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=700&q=85",
    title: "In the print studio",
    category: "Art & making",
    height: "h-72",
  },
  {
    id: "gallery-coffee",
    url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=85",
    title: "Slow coffee, good notes",
    category: "Food & stories",
    height: "h-56",
  },
  {
    id: "gallery-walk",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=85",
    title: "A view worth the climb",
    category: "Outdoors",
    height: "h-64",
  },
  {
    id: "gallery-garden",
    url: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=85",
    title: "The balcony harvest",
    category: "Slow living",
    height: "h-80",
  },
  {
    id: "gallery-books",
    url: "https://images.unsplash.com/photo-1526243741027-444d633d7365?auto=format&fit=crop&w=700&q=85",
    title: "One more chapter",
    category: "Books",
    height: "h-56",
  },
  {
    id: "gallery-music",
    url: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=85",
    title: "A late rehearsal",
    category: "Music",
    height: "h-72",
  },
]

export function ExplorePage() {
  const [query, setQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [likedGalleryItems, setLikedGalleryItems] =
    useState<Set<string> | null>(null)
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<
    (typeof galleryItems)[number] | null
  >(null)

  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { state } = useDemoPlatform()

  useEffect(() => {
    let frameId: number

    try {
      const storedLikes = window.localStorage.getItem(GALLERY_LIKES_STORAGE_KEY)
      const parsedLikes: unknown = storedLikes ? JSON.parse(storedLikes) : []

      const validLikes = Array.isArray(parsedLikes)
        ? parsedLikes.filter(
            (id): id is string =>
              typeof id === "string" &&
              galleryItems.some((item) => item.id === id),
          )
        : []

      frameId = window.requestAnimationFrame(() => {
        setLikedGalleryItems(new Set(validLikes))
      })
    } catch {
      frameId = window.requestAnimationFrame(() => {
        setLikedGalleryItems(new Set())
      })
    }

    return () => window.cancelAnimationFrame(frameId)
  }, [])

  useEffect(() => {
    if (likedGalleryItems === null) return

    try {
      window.localStorage.setItem(
        GALLERY_LIKES_STORAGE_KEY,
        JSON.stringify([...likedGalleryItems]),
      )
    } catch {
      // Gallery likes remain usable in memory if storage is unavailable.
    }
  }, [likedGalleryItems])

  const selectedInterest = searchParams.get("interest") ?? "All interests"
  const normalizedQuery = query.trim().toLowerCase()

  const interests = useMemo(
    () =>
      [
        ...new Set([
          ...demoInterests,
          ...demoPeople.flatMap((person) => person.interests),
        ]),
      ].sort((a, b) => a.localeCompare(b)),
    [],
  )

  const matchesInterest = (values: string[]) =>
    selectedInterest === "All interests" ||
    values.some((value) =>
      value.toLowerCase().includes(selectedInterest.toLowerCase()),
    )

  const communities = state.communities.filter((community) => {
    const communityText =
      `${community.name} ${community.description} ${community.category}`.toLowerCase()

    const matchingMembers = community.memberIds.some((id) => {
      const person = demoPeople.find((candidate) => candidate.id === id)

      return person
        ? matchesInterest(person.interests) &&
            (!normalizedQuery ||
              `${person.name} ${person.role} ${person.interests.join(" ")}`
                .toLowerCase()
                .includes(normalizedQuery))
        : false
    })

    return (
      (matchesInterest([community.category]) ||
        (selectedInterest !== "All interests" && matchingMembers)) &&
      (!normalizedQuery ||
        communityText.includes(normalizedQuery) ||
        matchingMembers)
    )
  })

  const people = demoPeople.filter((person) => {
    const personText =
      `${person.name} ${person.role} ${person.bio} ${person.interests.join(" ")}`.toLowerCase()

    const relationshipIsAvailable =
      !state.connectedPersonIds.includes(person.id) &&
      !state.receivedRequestIds.includes(person.id) &&
      !state.sentRequestIds.includes(person.id)

    return (
      relationshipIsAvailable &&
      matchesInterest(person.interests) &&
      (!normalizedQuery || personText.includes(normalizedQuery))
    )
  })

  function chooseInterest(interest: string) {
    const params = new URLSearchParams(searchParams.toString())

    if (interest === "All interests") {
      params.delete("interest")
    } else {
      params.set("interest", interest)
    }

    const suffix = params.toString()

    router.replace(suffix ? `${pathname}?${suffix}` : pathname, {
      scroll: false,
    })
  }

  function clearFilters() {
    setQuery("")
    chooseInterest("All interests")
  }

  function toggleGalleryLike(id: string) {
    setLikedGalleryItems((current) => {
      const next = new Set(current ?? [])

      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }

      return next
    })
  }

  const tabs = exploreTabs.map((tab) => ({
    ...tab,
    count:
      tab.id === "communities"
        ? communities.length
        : tab.id === "people"
          ? people.length
          : communities.length + people.length,
  }))

  const hasActiveFilters =
    Boolean(normalizedQuery) || selectedInterest !== "All interests"

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-8 pb-8">
      {/* Discovery hero */}
      <section className="border-hub-border from-hub-primary-soft via-hub-primary-wash to-hub-primary-soft relative isolate overflow-hidden rounded-[28px] border bg-gradient-to-br px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <div
          aria-hidden="true"
          className="bg-hub-primary-light/50 pointer-events-none absolute -top-24 -right-12 -z-10 size-72 rounded-full blur-3xl"
        />
        <div
          aria-hidden="true"
          className="bg-hub-primary-soft/70 pointer-events-none absolute right-1/3 -bottom-32 -z-10 size-64 rounded-full blur-3xl"
        />

        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-2xl">
            <div className="border-hub-border-control bg-hub-surface/75 text-hub-brand-mark mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase shadow-sm">
              <Sparkles size={13} aria-hidden="true" />
              Your next discovery starts here
            </div>

            <h1 className="text-hub-ink max-w-xl text-3xl leading-tight font-bold tracking-[-0.045em] sm:text-4xl lg:text-[42px]">
              Find inspiration.
              <span className="text-hub-primary-mid block">
                Find your community.
              </span>
            </h1>

            <p className="text-hub-body-muted mt-4 max-w-lg text-sm leading-6 sm:text-[15px]">
              Explore new interests, discover creative spaces, and connect with
              people who make your world a little bigger.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/communities"
                className="focus-visible:outline-hub-focus inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#7C13DC] to-[#5710B4] px-5 text-xs font-semibold text-white shadow-md shadow-[#6E19C6]/20 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#6E19C6]/25 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:transition-none"
              >
                Explore communities
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>

              <Link
                href="/connections"
                className="border-hub-border-control bg-hub-surface/80 text-hub-brand-mark hover:bg-hub-surface focus-visible:outline-hub-focus inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <UsersRound size={15} aria-hidden="true" />
                Meet people
              </Link>
            </div>
          </div>

          <div className="bg-hub-surface/65 hidden min-w-[190px] flex-col gap-3 rounded-2xl border border-white/80 p-5 shadow-sm backdrop-blur-sm sm:flex lg:mr-4">
            <div className="bg-hub-primary-soft text-hub-brand-mark flex size-10 items-center justify-center rounded-xl">
              <Compass size={20} aria-hidden="true" />
            </div>
            <p className="text-hub-ink text-2xl font-bold tracking-tight">
              {communities.length + people.length}
            </p>
            <p className="text-hub-body-muted text-xs leading-5">
              Discoverable demo profiles and communities
            </p>
            <div className="text-hub-primary-mid mt-1 flex items-center gap-1.5 text-[10px] font-semibold">
              <TrendingUp size={13} aria-hidden="true" />
              Explore something new
            </div>
          </div>
        </div>
      </section>

      {/* Search and interest filters */}
      <section
        aria-label="Explore filters"
        className="border-hub-border bg-hub-surface space-y-5 rounded-2xl border p-4 shadow-[0_4px_20px_rgba(67,31,105,0.035)] sm:p-5"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <label className="relative block min-w-0 flex-1 md:max-w-2xl">
            <span className="sr-only">Search people and communities</span>
            <Search
              size={17}
              className="text-hub-muted pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search people, communities, interests..."
              className="border-hub-border-control bg-hub-input-surface text-hub-ink placeholder:text-hub-placeholder focus:border-hub-focus focus:bg-hub-surface focus:ring-hub-focus/10 h-12 w-full rounded-xl border pr-11 pl-11 text-sm transition-colors outline-none focus:ring-3 motion-reduce:transition-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="text-hub-muted hover:bg-hub-primary-soft hover:text-hub-primary-hover focus-visible:outline-hub-focus absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1.5 transition-colors focus-visible:outline-2"
              >
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </label>

          <div className="text-hub-muted flex items-center gap-2 text-[11px]">
            <SlidersHorizontal size={15} aria-hidden="true" />
            <span>
              <strong className="text-hub-brand-mark font-semibold">
                {communities.length + people.length}
              </strong>{" "}
              matching results
            </span>
          </div>
        </div>

        <div className="border-hub-divider-soft border-t pt-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-hub-ink text-xs font-semibold">
                Explore by interest
              </p>
              <p className="text-hub-muted mt-0.5 text-[10px]">
                Choose a topic to personalize your discovery
              </p>
            </div>

            {selectedInterest !== "All interests" && (
              <button
                type="button"
                onClick={() => chooseInterest("All interests")}
                className="text-hub-brand-mark hover:text-hub-primary-hover shrink-0 text-[10px] font-semibold transition-colors hover:underline"
              >
                Clear selection
              </button>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {["All interests", ...interests].map((interest) => {
              const isSelected = selectedInterest === interest
              const chipClassName = `focus-visible:outline-hub-focus inline-flex min-h-9 shrink-0 items-center rounded-full border px-4 text-[11px] font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-1 motion-reduce:transition-none ${
                isSelected
                  ? "border-hub-primary-mid bg-hub-primary text-white shadow-sm shadow-[#6E19C6]/20"
                  : "border-hub-border bg-hub-surface text-hub-body-muted hover:border-hub-primary-light hover:bg-hub-primary-wash hover:text-hub-brand-mark"
              }`

              if (interest === "All interests") {
                return (
                  <button
                    key={interest}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => chooseInterest(interest)}
                    className={chipClassName}
                  >
                    {interest}
                  </button>
                )
              }

              return (
                <Link
                  key={interest}
                  href={`/explore/category/${createCategorySlug(interest)}`}
                  className={chipClassName}
                  aria-label={`Explore ${interest}`}
                >
                  {interest}
                </Link>
              )
            })}
          </div>

          {selectedInterest !== "All interests" && (
            <div className="border-hub-divider-soft mt-4 flex items-center gap-2 border-t pt-3">
              <Badge
                variant="secondary"
                className="border-hub-border-control bg-hub-primary-soft text-hub-brand-mark border"
              >
                {selectedInterest}
              </Badge>
              <span className="text-hub-muted text-[10px]">
                Interest filter active
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Result tabs */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-hub-primary-muted text-[10px] font-semibold tracking-[0.14em] uppercase">
              Made for discovery
            </p>
            <h2 className="text-hub-ink mt-1 text-xl font-bold tracking-[-0.035em]">
              Explore your world
            </h2>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-hub-brand-mark hover:bg-hub-primary-soft inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-semibold transition-colors"
            >
              <X size={13} aria-hidden="true" />
              Reset filters
            </button>
          )}
        </div>

        <SegmentedTabs
          ariaLabel="Explore results"
          idPrefix="explore"
          items={tabs}
          value={activeTab}
          onChange={setActiveTab}
        />
      </div>

      <TabPanel idPrefix="explore" value={activeTab} className="space-y-10">
        {/* Visual discovery gallery */}
        {activeTab === "all" && (
          <section aria-labelledby="visual-discovery-title">
            <div className="mb-5 flex items-end justify-between gap-3">
              <div>
                <div className="text-hub-primary-mid mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase">
                  <Sparkles size={13} aria-hidden="true" />A little inspiration
                </div>
                <h2
                  id="visual-discovery-title"
                  className="text-hub-ink text-xl font-bold tracking-[-0.035em]"
                >
                  Today&apos;s visual trail
                </h2>
                <p className="text-hub-muted mt-1 text-xs">
                  A collection of things worth discovering
                </p>
              </div>
            </div>

            <div className="columns-2 gap-3 sm:columns-3 lg:columns-4">
              {galleryItems.map((item) => {
                const isLiked = likedGalleryItems?.has(item.id) ?? false

                return (
                  <figure
                    key={item.id}
                    className={`group border-hub-border bg-hub-primary-soft relative mb-3 break-inside-avoid overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#48216D]/10 motion-reduce:transform-none motion-reduce:transition-none ${item.height}`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedGalleryItem(item)}
                      aria-label={`View ${item.title}`}
                      className="block size-full cursor-zoom-in text-left"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.url}
                        alt={item.title}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                      />
                    </button>

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#1B1028]/80 via-transparent to-black/5 opacity-80 transition-opacity group-hover:opacity-100"
                    />

                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white sm:p-4">
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-semibold sm:text-sm">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-[9px] font-medium text-white/75 sm:text-[10px]">
                          {item.category}
                        </span>
                      </span>

                      <button
                        type="button"
                        aria-label={
                          isLiked
                            ? `Unlike ${item.title}`
                            : `Like ${item.title}`
                        }
                        aria-pressed={isLiked}
                        onClick={() => toggleGalleryLike(item.id)}
                        className="hover:bg-hub-surface/25 flex size-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white shadow-sm backdrop-blur-md transition-all hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <Heart
                          size={16}
                          fill={isLiked ? "currentColor" : "none"}
                          className={isLiked ? "text-[#FFB7D0]" : ""}
                          aria-hidden="true"
                        />
                      </button>
                    </figcaption>
                  </figure>
                )
              })}
            </div>
          </section>
        )}

        {/* Communities */}
        {(activeTab === "all" || activeTab === "communities") && (
          <section aria-labelledby="explore-communities-title">
            <div className="mb-5 flex items-end justify-between gap-3">
              <div>
                <div className="text-hub-primary-mid mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase">
                  <Compass size={13} aria-hidden="true" />
                  Shared interests, shared space
                </div>
                <h2
                  id="explore-communities-title"
                  className="text-hub-ink text-xl font-bold tracking-[-0.035em]"
                >
                  Communities to step into
                </h2>
                <p className="text-hub-muted mt-1 text-xs">
                  Find a space where your interests belong
                </p>
              </div>

              <Link
                href="/communities"
                className="text-hub-brand-mark hover:text-hub-primary-hover inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold transition-colors"
              >
                See all
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            {communities.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {communities.map((community, index) => (
                  <CommunityCard
                    key={community.id}
                    community={community}
                    featured={index === 0 && communities.length > 2}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No communities match those filters"
                description="Try another search or clear the interest filter to see all of the demo spaces."
                action={
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-hub-brand-mark hover:text-hub-primary-hover text-xs font-semibold hover:underline"
                  >
                    Clear filters
                  </button>
                }
              />
            )}
          </section>
        )}

        {/* People */}
        {(activeTab === "all" || activeTab === "people") && (
          <section aria-labelledby="explore-people-title">
            <div className="mb-5 flex items-end justify-between gap-3">
              <div>
                <div className="text-hub-primary-mid mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase">
                  <UsersRound size={13} aria-hidden="true" />
                  Meet someone new
                </div>
                <h2
                  id="explore-people-title"
                  className="text-hub-ink text-xl font-bold tracking-[-0.035em]"
                >
                  People with a point of connection
                </h2>
                <p className="text-hub-muted mt-1 text-xs">
                  Discover people who share your interests
                </p>
              </div>

              <Link
                href="/connections"
                className="text-hub-brand-mark hover:text-hub-primary-hover inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold transition-colors"
              >
                Your network
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            {people.length > 0 ? (
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {people.map((person) => (
                  <PersonCard key={person.id} person={person} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No people match those filters"
                description="Try a different search or interest to discover more sample profiles."
                action={
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-hub-brand-mark hover:text-hub-primary-hover text-xs font-semibold hover:underline"
                  >
                    Clear filters
                  </button>
                }
              />
            )}
          </section>
        )}
      </TabPanel>

      <Dialog
        open={Boolean(selectedGalleryItem)}
        onOpenChange={(open) => {
          if (!open) setSelectedGalleryItem(null)
        }}
      >
        <DialogContent className="border-hub-border bg-hub-surface max-w-3xl p-3 sm:p-5">
          {selectedGalleryItem && (
            <>
              <DialogHeader className="pr-8">
                <DialogTitle className="text-hub-ink">
                  {selectedGalleryItem.title}
                </DialogTitle>
                <DialogDescription>
                  {selectedGalleryItem.category}
                </DialogDescription>
              </DialogHeader>

              <div className="bg-hub-primary-soft flex max-h-[75vh] items-center justify-center overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedGalleryItem.url}
                  alt={selectedGalleryItem.title}
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <DemoNote>
        Profiles and communities are illustrative. Connection and join actions
        update this in-memory demo only.
      </DemoNote>
    </div>
  )
}
