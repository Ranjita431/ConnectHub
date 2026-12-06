"use client"

import { ArrowUpRight, Hash, Plus } from "lucide-react"
import Link from "next/link"
import { ActivityFeed } from "./activity-feed"
import { Avatar } from "@/components/ui/avatar"
import { demoPeople } from "@/lib/demo-platform"
import { useDemoPlatform } from "@/lib/demo-platform-state"
import { ThemeToggle } from "@/components/layout/theme-toggle"

export function DashboardHome() {
  const { state, actions } = useDemoPlatform()

  const suggestions = demoPeople
    .filter(
      (person) =>
        !state.connectedPersonIds.includes(person.id) &&
        !state.sentRequestIds.includes(person.id) &&
        !state.receivedRequestIds.includes(person.id),
    )
    .slice(0, 4)

  const trendingTopics = [
    "CreativeProcess",
    "WeekendStories",
    "SlowLiving",
    "CommunityDesign",
  ]

  return (
    <main className="dashboard-shell bg-hub-canvas -mx-4 -my-6 min-h-[calc(100vh-68px)] px-3 py-6 sm:-mx-8 sm:px-6 sm:py-8 lg:px-8">
      <div className="dashboard-panel mx-auto grid w-full max-w-[1180px] grid-cols-1 items-start gap-7 xl:grid-cols-[minmax(0,620px)_280px] xl:justify-center">
        {/* Main feed */}
        <section className="min-w-0">
          <header className="mb-7">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-hub-ink text-[28px] font-bold tracking-[-0.045em] sm:text-[30px]">
                  Your feed
                </h1>

                <p className="text-hub-muted mt-1.5 text-[13px] leading-5">
                  Catch up with what&apos;s happening around your community.
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {/* Mobile-only theme control */}
                <div className="lg:hidden">
                  <ThemeToggle />
                </div>

                <Link
                  href="/explore"
                  className="text-hub-brand-mark hover:bg-hub-primary-soft hidden items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:flex"
                >
                  Explore
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </header>

          <ActivityFeed />
        </section>

        {/* Right sidebar */}
        <aside className="hidden space-y-5 self-start xl:sticky xl:top-7 xl:block">
          {/* Profile */}
          <section className="border-hub-border bg-hub-surface rounded-2xl border p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-hub-ink text-[14px] font-semibold">
                Your profile
              </h2>

              <Link
                href="/profile/demo"
                aria-label="View profile"
                className="text-hub-muted hover:bg-hub-primary-soft hover:text-hub-brand-mark flex size-8 items-center justify-center rounded-lg transition-colors"
              >
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Avatar
                name={state.profile.name}
                size="lg"
                className="border-hub-border-control bg-hub-primary-soft text-hub-primary-hover border font-semibold"
              />

              <div className="min-w-0 flex-1">
                <p className="text-hub-ink truncate text-[13px] font-semibold">
                  {state.profile.name}
                </p>

                <p className="text-hub-muted mt-1 truncate text-[11px]">
                  @ranjita
                </p>
              </div>
            </div>

            <div className="border-hub-divider-soft mt-4 border-t pt-3">
              <Link
                href="/profile/demo"
                className="bg-hub-primary-soft text-hub-primary-hover hover:bg-hub-primary-hover-wash flex items-center justify-center rounded-lg px-3 py-2.5 text-xs font-semibold transition-colors"
              >
                View your profile
              </Link>
            </div>
          </section>

          {/* Suggested people */}
          <section className="border-hub-border bg-hub-surface rounded-2xl border p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-hub-ink text-[14px] font-semibold">
                  People you may know
                </h2>

                <p className="text-hub-muted mt-1 text-[11px]">
                  Find people to connect with
                </p>
              </div>

              <Link
                href="/connections"
                className="text-hub-brand-mark hover:text-hub-primary-hover text-[11px] font-semibold transition-colors"
              >
                See all
              </Link>
            </div>

            <div className="space-y-4">
              {suggestions.map((person) => (
                <div key={person.id} className="flex items-center gap-2.5">
                  <Link href={`/profile/${person.id}`} className="shrink-0">
                    <Avatar
                      name={person.name}
                      size="md"
                      className={person.color}
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/profile/${person.id}`}
                      className="text-hub-ink hover:text-hub-brand-mark block truncate text-xs font-semibold transition-colors"
                    >
                      {person.name}
                    </Link>

                    <p className="text-hub-muted mt-1 truncate text-[10px]">
                      {person.role}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => actions.requestConnection(person.id)}
                    className="bg-hub-primary text-hub-night hover:bg-hub-primary-hover focus-visible:outline-hub-focus flex h-8 shrink-0 items-center gap-1 rounded-lg px-2.5 text-[10px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
                  >
                    <Plus size={12} strokeWidth={2.4} />
                    Connect
                  </button>
                </div>
              ))}

              {suggestions.length === 0 && (
                <p className="text-hub-muted py-3 text-center text-xs">
                  You&apos;re all caught up with suggestions.
                </p>
              )}
            </div>
          </section>

          {/* Trending topics */}
          <section className="border-hub-border bg-hub-surface rounded-2xl border p-5">
            <div className="mb-3">
              <h2 className="text-hub-ink text-[14px] font-semibold">
                Trending topics
              </h2>

              <p className="text-hub-muted mt-1 text-[11px]">
                Conversations worth exploring
              </p>
            </div>

            <div className="space-y-1">
              {trendingTopics.map((topic) => (
                <Link
                  key={topic}
                  href={`/explore?interest=${encodeURIComponent(topic)}`}
                  className="group hover:bg-hub-canvas flex items-center justify-between rounded-lg px-2 py-2.5 transition-colors"
                >
                  <span className="text-hub-body group-hover:text-hub-brand-mark flex items-center gap-2.5 text-xs font-medium transition-colors">
                    <Hash
                      size={15}
                      className="text-hub-accent shrink-0"
                      aria-hidden="true"
                    />
                    {topic}
                  </span>

                  <ArrowUpRight
                    size={14}
                    className="text-hub-placeholder group-hover:text-hub-brand-mark transition-colors"
                  />
                </Link>
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer className="text-hub-muted px-1 text-[10px] leading-5">
            <div className="flex flex-wrap gap-x-2">
              <Link href="/about" className="hover:text-hub-brand-mark">
                About
              </Link>
              <span>·</span>
              <Link href="/help" className="hover:text-hub-brand-mark">
                Help
              </Link>
              <span>·</span>
              <Link href="/settings" className="hover:text-hub-brand-mark">
                Privacy
              </Link>
              <span>·</span>
              <span>Terms</span>
            </div>

            <p className="mt-1">© 2026 ConnectHub</p>
          </footer>
        </aside>
      </div>
    </main>
  )
}
