"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Compass,
  FileText,
  Hash,
  Search,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react"

import { Avatar } from "@/components/ui/avatar"
import { demoPeople, demoInterests } from "@/lib/demo-platform"
import { useDemoPlatform } from "@/lib/demo-platform-state"

type SearchCategory = "all" | "people" | "posts" | "communities" | "hashtags"

const categories: { id: SearchCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "people", label: "People" },
  { id: "posts", label: "Posts" },
  { id: "communities", label: "Communities" },
  { id: "hashtags", label: "Hashtags" },
]

const trendingTopics = [
  "Technology",
  "Photography",
  "Design",
  "Artificial Intelligence",
  "Travel",
  "Programming",
]

export function SearchPage() {
  const router = useRouter()
  const params = useSearchParams()
  const initialQuery = params.get("q") ?? ""

  const [query, setQuery] = useState(initialQuery)
  const [recent, setRecent] = useState<string[]>([])
  const [activeCategory, setActiveCategory] = useState<SearchCategory>("all")

  const { state } = useDemoPlatform()
  const normalizedQuery = query.trim().toLowerCase()
  const hasQuery = normalizedQuery.length > 0

  const people = useMemo(
    () =>
      demoPeople.filter((person) =>
        `${person.name} ${person.role} ${person.bio} ${person.interests.join(" ")}`
          .toLowerCase()
          .includes(normalizedQuery),
      ),
    [normalizedQuery],
  )

  const posts = useMemo(
    () =>
      state.socialPosts.filter((post) => {
        const author = demoPeople.find((person) => person.id === post.authorId)
        return `${post.message} ${author?.name ?? ""} ${author?.role ?? ""}`
          .toLowerCase()
          .includes(normalizedQuery)
      }),
    [normalizedQuery, state.socialPosts],
  )

  const communities = useMemo(
    () =>
      state.communities.filter((community) =>
        `${community.name} ${community.category} ${community.description}`
          .toLowerCase()
          .includes(normalizedQuery),
      ),
    [normalizedQuery, state.communities],
  )

  const hashtags = useMemo(
    () =>
      demoInterests.filter((interest) =>
        interest.toLowerCase().includes(normalizedQuery),
      ),
    [normalizedQuery],
  )

  const resultCount =
    people.length + posts.length + communities.length + hashtags.length

  function submitSearch(value: string) {
    const nextQuery = value.trim()
    setQuery(nextQuery)
    setActiveCategory("all")

    router.replace(
      nextQuery ? `/search?q=${encodeURIComponent(nextQuery)}` : "/search",
      { scroll: false },
    )

    if (nextQuery) {
      setRecent((current) =>
        [nextQuery, ...current.filter((item) => item !== nextQuery)].slice(
          0,
          6,
        ),
      )
    }
  }

  function clearSearch() {
    setQuery("")
    setActiveCategory("all")
    router.replace("/search", { scroll: false })
  }

  function selectTopic(topic: string) {
    submitSearch(topic)
  }

  function showCategory(category: SearchCategory) {
    return activeCategory === "all" || activeCategory === category
  }

  return (
    <div className="mx-auto w-full max-w-[1120px] space-y-7 pb-10">
      {/* Page heading */}
      <header className="space-y-2">
        <div className="text-hub-primary-mid flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase">
          <Sparkles size={14} />
          Discover your community
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="editorial-heading text-hub-title text-3xl sm:text-4xl">
              Search
            </h1>
            <p className="text-hub-muted mt-2 max-w-xl text-sm leading-6">
              Find people, conversations, communities, and ideas worth
              exploring.
            </p>
          </div>

          <Link
            href="/explore"
            className="border-hub-border text-hub-primary hover:border-hub-primary-light hover:bg-hub-primary-wash inline-flex items-center gap-2 rounded-xl border bg-white px-3.5 py-2.5 text-xs font-semibold transition"
          >
            Explore
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </header>

      {/* Search input */}
      <section className="border-hub-border rounded-3xl border bg-white p-3 shadow-[0_8px_30px_rgba(70,35,110,0.045)] sm:p-5">
        <form
          role="search"
          onSubmit={(event) => {
            event.preventDefault()
            submitSearch(query)
          }}
          className="relative"
        >
          <Search
            size={20}
            className="text-hub-primary-mid pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
          />

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search people, posts, hashtags, communities..."
            aria-label="Search ConnectHub"
            className="border-hub-border-control bg-hub-canvas text-hub-ink placeholder:text-hub-muted/80 hover:border-hub-primary-light focus:border-hub-primary-light focus:ring-hub-accent/10 h-14 w-full rounded-2xl border pr-24 pl-12 text-sm transition outline-none focus:bg-white focus:ring-4"
          />

          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={clearSearch}
              className="text-hub-muted hover:bg-hub-primary-wash hover:text-hub-primary absolute top-1/2 right-3 flex size-8 -translate-y-1/2 items-center justify-center rounded-full transition"
            >
              <X size={16} />
            </button>
          )}

          <button
            type="submit"
            className="bg-hub-primary hover:bg-hub-primary-mid focus-visible:outline-hub-primary absolute top-1/2 right-12 -translate-y-1/2 rounded-xl px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Search
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-hub-muted mr-1 text-[11px] font-medium">
            Try:
          </span>
          {["Design", "Technology", "Photography"].map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => selectTopic(topic)}
              className="border-hub-border text-hub-body hover:border-hub-primary-light hover:bg-hub-primary-wash hover:text-hub-primary rounded-full border bg-white px-3 py-1.5 text-[11px] font-medium transition"
            >
              {topic}
            </button>
          ))}
        </div>
      </section>

      {/* Recent searches */}
      {!hasQuery && recent.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-hub-heading text-sm font-semibold">
              Recent searches
            </h2>
            <button
              type="button"
              onClick={() => setRecent([])}
              className="text-hub-primary hover:text-hub-primary-mid text-xs font-semibold transition"
            >
              Clear history
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {recent.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => submitSearch(item)}
                className="border-hub-border text-hub-body hover:border-hub-primary-light hover:bg-hub-primary-wash inline-flex items-center gap-2 rounded-full border bg-white px-3.5 py-2 text-xs transition"
              >
                <Clock3 size={13} className="text-hub-muted" />
                {item}
                <X
                  size={12}
                  className="text-hub-muted ml-1"
                  onClick={(event) => {
                    event.stopPropagation()
                    setRecent((current) =>
                      current.filter((entry) => entry !== item),
                    )
                  }}
                />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Search results */}
      {hasQuery ? (
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-hub-muted text-xs">Search results for</p>
              <h2 className="text-hub-heading mt-1 text-xl font-semibold">
                “{query.trim()}”
              </h2>
              <p className="text-hub-muted mt-1 text-xs">
                {resultCount} matching{" "}
                {resultCount === 1 ? "result" : "results"}
              </p>
            </div>
          </div>

          {/* Category filters */}
          <div className="border-hub-border flex gap-2 overflow-x-auto border-b pb-3">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeCategory === category.id
                    ? "bg-hub-primary text-white shadow-sm"
                    : "border-hub-border text-hub-body hover:border-hub-primary-light hover:bg-hub-primary-wash hover:text-hub-primary border bg-white"
                }`}
              >
                {category.label}
                {category.id === "people" && ` ${people.length}`}
                {category.id === "posts" && ` ${posts.length}`}
                {category.id === "communities" && ` ${communities.length}`}
                {category.id === "hashtags" && ` ${hashtags.length}`}
              </button>
            ))}
          </div>

          {resultCount === 0 ? (
            <div className="border-hub-border rounded-3xl border border-dashed bg-white px-5 py-14 text-center">
              <div className="bg-hub-primary-wash text-hub-primary mx-auto flex size-14 items-center justify-center rounded-2xl">
                <Search size={23} />
              </div>
              <h3 className="text-hub-heading mt-4 text-base font-semibold">
                No results found
              </h3>
              <p className="text-hub-muted mx-auto mt-2 max-w-sm text-sm leading-6">
                We couldn&apos;t find anything matching “{query}”. Try another
                name, topic, or keyword.
              </p>
              <button
                type="button"
                onClick={clearSearch}
                className="bg-hub-primary hover:bg-hub-primary-mid mt-5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
              <div className="min-w-0 space-y-7">
                {/* People results */}
                {showCategory("people") && people.length > 0 && (
                  <section className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <UsersRound size={17} className="text-hub-primary" />
                        <h3 className="text-hub-heading text-sm font-semibold">
                          People
                        </h3>
                      </div>
                      <span className="text-hub-muted text-xs">
                        {people.length} found
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {people.map((person) => (
                        <Link
                          key={person.id}
                          href={`/profile/${person.id}`}
                          className="group border-hub-border hover:border-hub-primary-light flex min-w-0 items-center gap-3 rounded-2xl border bg-white p-3.5 transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(70,35,110,0.07)]"
                        >
                          <Avatar
                            name={person.name}
                            size="lg"
                            className={person.color}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-hub-heading group-hover:text-hub-primary truncate text-sm font-semibold">
                              {person.name}
                            </p>
                            <p className="text-hub-muted mt-0.5 truncate text-xs">
                              {person.role}
                            </p>
                          </div>
                          <ArrowUpRight
                            size={15}
                            className="text-hub-muted group-hover:text-hub-primary shrink-0 transition"
                          />
                        </Link>
                      ))}
                    </div>
                  </section>
                )}

                {/* Post results */}
                {showCategory("posts") && posts.length > 0 && (
                  <section className="space-y-3">
                    <div className="flex items-center gap-2">
                      <FileText size={17} className="text-hub-primary" />
                      <h3 className="text-hub-heading text-sm font-semibold">
                        Posts
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {posts.map((post) => {
                        const author = demoPeople.find(
                          (person) => person.id === post.authorId,
                        )

                        return (
                          <article
                            key={post.id}
                            className="border-hub-border hover:border-hub-primary-light rounded-2xl border bg-white p-4 transition hover:shadow-[0_8px_24px_rgba(70,35,110,0.05)]"
                          >
                            <div className="flex items-center gap-2.5">
                              {author ? (
                                <Avatar
                                  name={author.name}
                                  size="sm"
                                  className={author.color}
                                />
                              ) : (
                                <Avatar
                                  name="You"
                                  size="sm"
                                  className="bg-hub-primary-wash text-hub-primary"
                                />
                              )}
                              <div className="min-w-0">
                                <p className="text-hub-heading text-xs font-semibold">
                                  {author?.name ?? "You"}
                                </p>
                                <p className="text-hub-muted text-[10px]">
                                  {author?.role ?? "ConnectHub member"}
                                </p>
                              </div>
                            </div>

                            <p className="text-hub-body mt-3 text-sm leading-6 whitespace-pre-wrap">
                              {post.message}
                            </p>

                            {author && (
                              <Link
                                href={`/profile/${author.id}`}
                                className="text-hub-primary mt-3 inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                              >
                                View profile
                                <ArrowRight size={13} />
                              </Link>
                            )}
                          </article>
                        )
                      })}
                    </div>
                  </section>
                )}

                {/* Community results */}
                {showCategory("communities") && communities.length > 0 && (
                  <section className="space-y-3">
                    <div className="flex items-center gap-2">
                      <UsersRound size={17} className="text-hub-primary" />
                      <h3 className="text-hub-heading text-sm font-semibold">
                        Communities
                      </h3>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {communities.map((community) => (
                        <Link
                          key={community.id}
                          href={`/communities/${community.id}`}
                          className="group border-hub-border hover:border-hub-primary-light rounded-2xl border bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(70,35,110,0.06)]"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="bg-hub-primary-wash text-hub-primary flex size-10 items-center justify-center rounded-xl">
                              <UsersRound size={18} />
                            </div>
                            <ArrowUpRight
                              size={15}
                              className="text-hub-muted group-hover:text-hub-primary transition"
                            />
                          </div>
                          <h4 className="text-hub-heading group-hover:text-hub-primary mt-3 text-sm font-semibold">
                            {community.name}
                          </h4>
                          <p className="text-hub-primary-mid mt-1 text-[11px] font-medium">
                            {community.category}
                          </p>
                          <p className="text-hub-muted mt-2 line-clamp-2 text-xs leading-5">
                            {community.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}

                {/* Hashtag results */}
                {showCategory("hashtags") && hashtags.length > 0 && (
                  <section className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Hash size={17} className="text-hub-primary" />
                      <h3 className="text-hub-heading text-sm font-semibold">
                        Topics and hashtags
                      </h3>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      {hashtags.map((tag) => (
                        <Link
                          key={tag}
                          href={`/explore?interest=${encodeURIComponent(tag)}`}
                          className="border-hub-border hover:border-hub-primary-light hover:bg-hub-primary-wash flex items-center gap-3 rounded-2xl border bg-white p-3.5 transition"
                        >
                          <span className="bg-hub-primary-wash text-hub-primary flex size-9 items-center justify-center rounded-xl">
                            <Hash size={16} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="text-hub-heading block truncate text-sm font-semibold">
                              #{tag.replace(/\s+/g, "")}
                            </span>
                            <span className="text-hub-muted mt-0.5 block text-[10px]">
                              Explore this topic
                            </span>
                          </span>
                          <ArrowUpRight size={14} className="text-hub-muted" />
                        </Link>
                      ))}
                    </div>
                  </section>
                )}

                {/* No matches for selected category */}
                {resultCount > 0 &&
                  ((activeCategory === "people" && people.length === 0) ||
                    (activeCategory === "posts" && posts.length === 0) ||
                    (activeCategory === "communities" &&
                      communities.length === 0) ||
                    (activeCategory === "hashtags" &&
                      hashtags.length === 0)) && (
                    <div className="border-hub-border rounded-2xl border border-dashed bg-white p-8 text-center">
                      <p className="text-hub-heading text-sm font-medium">
                        No {activeCategory} found
                      </p>
                      <p className="text-hub-muted mt-1 text-xs">
                        Try another category to see more results.
                      </p>
                    </div>
                  )}
              </div>

              {/* Related discovery sidebar */}
              <aside className="space-y-5">
                <section className="border-hub-border rounded-2xl border bg-white p-4">
                  <div className="flex items-center gap-2">
                    <Sparkles size={16} className="text-hub-primary" />
                    <h3 className="text-hub-heading text-sm font-semibold">
                      Keep exploring
                    </h3>
                  </div>
                  <p className="text-hub-muted mt-2 text-xs leading-5">
                    Discover conversations and creators around topics you enjoy.
                  </p>
                  <Link
                    href="/explore"
                    className="bg-hub-primary-wash text-hub-primary hover:bg-hub-primary/10 mt-4 flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition"
                  >
                    Explore ConnectHub
                    <ArrowRight size={14} />
                  </Link>
                </section>

                <section className="border-hub-border rounded-2xl border bg-white p-4">
                  <div className="flex items-center gap-2">
                    <Compass size={16} className="text-hub-primary" />
                    <h3 className="text-hub-heading text-sm font-semibold">
                      Related topics
                    </h3>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {demoInterests
                      .filter(
                        (interest) =>
                          !interest.toLowerCase().includes(normalizedQuery),
                      )
                      .slice(0, 8)
                      .map((interest) => (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => selectTopic(interest)}
                          className="border-hub-border bg-hub-canvas text-hub-body hover:border-hub-primary-light hover:bg-hub-primary-wash hover:text-hub-primary rounded-full border px-3 py-1.5 text-[10px] font-medium transition"
                        >
                          #{interest.replace(/\s+/g, "")}
                        </button>
                      ))}
                  </div>
                </section>
              </aside>
            </div>
          )}
        </section>
      ) : (
        /* Discovery home when search is empty */
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <section className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-hub-primary-mid text-xs font-medium">
                  A little inspiration
                </p>
                <h2 className="text-hub-heading mt-1 text-lg font-semibold">
                  People to discover
                </h2>
              </div>
              <span className="bg-hub-primary-wash text-hub-primary rounded-full px-3 py-1.5 text-[10px] font-semibold">
                Suggested
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {demoPeople.slice(0, 6).map((person) => (
                <Link
                  key={person.id}
                  href={`/profile/${person.id}`}
                  className="group border-hub-border hover:border-hub-primary-light flex items-center gap-3 rounded-2xl border bg-white p-3.5 transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(70,35,110,0.06)]"
                >
                  <Avatar
                    name={person.name}
                    size="lg"
                    className={person.color}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-hub-heading group-hover:text-hub-primary truncate text-sm font-semibold">
                      {person.name}
                    </p>
                    <p className="text-hub-muted mt-0.5 truncate text-xs">
                      {person.role}
                    </p>
                    <p className="text-hub-primary-mid mt-1 truncate text-[10px]">
                      {person.interests.slice(0, 2).join(" · ")}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="text-hub-muted group-hover:text-hub-primary shrink-0 transition"
                  />
                </Link>
              ))}
            </div>
          </section>

          <aside className="space-y-5">
            <section className="border-hub-border rounded-2xl border bg-white p-4">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-hub-primary" />
                <h2 className="text-hub-heading text-sm font-semibold">
                  Trending topics
                </h2>
              </div>
              <div className="mt-3 space-y-1">
                {trendingTopics.map((topic, index) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => selectTopic(topic)}
                    className="group hover:bg-hub-primary-wash flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transition"
                  >
                    <span className="bg-hub-primary-wash text-hub-primary flex size-7 items-center justify-center rounded-lg text-[10px] font-bold">
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="text-hub-heading group-hover:text-hub-primary block truncate text-xs font-semibold">
                        {topic}
                      </span>
                      <span className="text-hub-muted mt-0.5 block text-[10px]">
                        Explore conversations
                      </span>
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="text-hub-muted group-hover:text-hub-primary"
                    />
                  </button>
                ))}
              </div>
            </section>

            <section className="border-hub-border rounded-2xl border bg-white p-4">
              <div className="flex items-center gap-2">
                <Hash size={16} className="text-hub-primary" />
                <h2 className="text-hub-heading text-sm font-semibold">
                  Popular hashtags
                </h2>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {demoInterests.slice(0, 10).map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => selectTopic(interest)}
                    className="border-hub-border bg-hub-canvas text-hub-primary hover:border-hub-primary-light hover:bg-hub-primary-wash rounded-full border px-3 py-1.5 text-[10px] font-medium transition"
                  >
                    #{interest.replace(/\s+/g, "")}
                  </button>
                ))}
              </div>
            </section>

            <Link
              href="/explore"
              className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#7c13dc] to-[#5710b4] p-4 text-white shadow-[0_8px_24px_rgba(110,25,198,0.16)] transition hover:-translate-y-0.5"
            >
              <span>
                <span className="block text-sm font-semibold">
                  Explore something new
                </span>
                <span className="mt-1 block text-[10px] text-white/75">
                  Find your next interest
                </span>
              </span>
              <ArrowUpRight size={19} />
            </Link>
          </aside>
        </div>
      )}
    </div>
  )
}
