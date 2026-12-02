"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Clock3, Search, X } from "lucide-react"
import { Avatar } from "@/components/ui/avatar"
import { demoPeople, demoInterests } from "@/lib/demo-platform"
import { useDemoPlatform } from "@/lib/demo-platform-state"

export function SearchPage() {
  const router = useRouter()
  const params = useSearchParams()
  const initialQuery = params.get("q") ?? ""
  const [query, setQuery] = useState(initialQuery)
  const [recent, setRecent] = useState<string[]>([])
  const { state } = useDemoPlatform()
  const normalizedQuery = query.trim().toLowerCase()

  const people = useMemo(
    () =>
      demoPeople.filter((person) =>
        `${person.name} ${person.role} ${person.bio} ${person.interests.join(" ")}`
          .toLowerCase()
          .includes(normalizedQuery),
      ),
    [normalizedQuery],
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

  function submitSearch(value: string) {
    const nextQuery = value.trim()
    setQuery(nextQuery)
    router.replace(nextQuery ? `/search?q=${encodeURIComponent(nextQuery)}` : "/search", {
      scroll: false,
    })
    if (nextQuery) {
      setRecent((current) =>
        [nextQuery, ...current.filter((item) => item !== nextQuery)].slice(0, 6),
      )
    }
  }

  return (
    <div className="mx-auto w-full max-w-[900px] space-y-6">
      <header>
        <p className="text-[10px] font-semibold tracking-[0.16em] text-hub-primary-mid uppercase">
          Find something good
        </p>
        <h1 className="editorial-heading mt-1 text-3xl text-hub-title">Search</h1>
      </header>

      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          submitSearch(query)
        }}
        className="relative"
      >
        <Search
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-hub-muted"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => submitSearch(event.target.value)}
          placeholder="Search people, hashtags, and communities"
          className="h-12 w-full rounded-2xl border border-hub-border-control bg-white pr-11 pl-11 text-sm text-hub-ink outline-none focus:border-hub-primary-light focus:ring-3 focus:ring-hub-accent/10"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => submitSearch("")}
            className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-hub-muted hover:bg-hub-primary-wash"
          >
            <X size={15} />
          </button>
        )}
      </form>

      {!normalizedQuery && recent.length > 0 && (
        <section className="rounded-2xl border border-hub-border bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-hub-heading">Recent searches</h2>
            <button
              type="button"
              onClick={() => setRecent([])}
              className="text-xs font-semibold text-hub-primary"
            >
              Clear all
            </button>
          </div>
          <div className="space-y-1">
            {recent.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => submitSearch(item)}
                className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-sm text-hub-body hover:bg-hub-primary-wash"
              >
                <Clock3 size={15} className="text-hub-muted" />
                {item}
              </button>
            ))}
          </div>
        </section>
      )}

      {normalizedQuery ? (
        <div className="grid gap-6 md:grid-cols-[1fr_260px]">
          <section className="space-y-3">
            <h2 className="text-sm font-semibold text-hub-heading">People</h2>
            {people.length > 0 ? people.map((person) => (
              <Link
                key={person.id}
                href={`/profile/${person.id}`}
                className="flex items-center gap-3 rounded-2xl border border-hub-border bg-white p-3 transition hover:border-hub-primary-border"
              >
                <Avatar name={person.name} size="md" className={person.color} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-hub-heading">{person.name}</p>
                  <p className="mt-0.5 truncate text-xs text-hub-muted">{person.role}</p>
                </div>
              </Link>
            )) : (
              <p className="rounded-2xl border border-hub-border bg-white p-5 text-sm text-hub-muted">
                No people match “{query}”.
              </p>
            )}
          </section>

          <aside className="space-y-5">
            <section className="rounded-2xl border border-hub-border bg-white p-4">
              <h2 className="mb-3 text-sm font-semibold text-hub-heading">Hashtags</h2>
              {hashtags.length > 0 ? hashtags.map((tag) => (
                <Link
                  key={tag}
                  href={`/explore?interest=${encodeURIComponent(tag)}`}
                  className="block rounded-lg px-2 py-2 text-sm text-hub-primary hover:bg-hub-primary-wash"
                >
                  #{tag.replace(/\s+/g, "")}
                </Link>
              )) : <p className="text-xs text-hub-muted">No matching hashtags.</p>}
            </section>
            <section className="rounded-2xl border border-hub-border bg-white p-4">
              <h2 className="mb-3 text-sm font-semibold text-hub-heading">Communities</h2>
              {communities.length > 0 ? communities.map((community) => (
                <Link
                  key={community.id}
                  href={`/communities/${community.id}`}
                  className="block rounded-lg px-2 py-2 text-sm text-hub-heading hover:bg-hub-primary-wash"
                >
                  {community.name}
                </Link>
              )) : <p className="text-xs text-hub-muted">No matching communities.</p>}
            </section>
          </aside>
        </div>
      ) : (
        <section className="rounded-2xl border border-hub-border bg-white p-5">
          <h2 className="text-sm font-semibold text-hub-heading">Suggested searches</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {demoInterests.map((interest) => (
              <button
                key={interest}
                type="button"
                onClick={() => submitSearch(interest)}
                className="rounded-full border border-hub-border bg-hub-primary-wash px-3 py-2 text-xs font-medium text-hub-primary"
              >
                #{interest.replace(/\s+/g, "")}
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
