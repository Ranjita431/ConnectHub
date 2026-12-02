
"use client"

import { ArrowUpRight, Bell, Hash, Plus } from "lucide-react"
import Link from "next/link"
import { ActivityFeed } from "./activity-feed"
import { Avatar } from "@/components/ui/avatar"
import { demoPeople } from "@/lib/demo-platform"
import { useDemoPlatform } from "@/lib/demo-platform-state"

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

  return (
    <main className="dashboard-shell -mx-4 -my-6 min-h-[calc(100vh-68px)] px-3 py-5 sm:-mx-8 sm:px-6 sm:py-7 lg:px-8">
      <div className="dashboard-panel mx-auto grid w-full max-w-[1180px] grid-cols-1 items-start gap-7 xl:grid-cols-[minmax(0,620px)_280px] xl:justify-center">
        <section className="min-w-0">
          <header className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[#A879A3] uppercase">
                Today
              </p>
              <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.035em] text-hub-title">
                Your feed
              </h1>
            </div>
            <Link
              href="/notifications"
              aria-label="Notifications"
              className="relative flex size-10 items-center justify-center rounded-full border border-hub-border bg-white text-hub-muted shadow-[0_4px_14px_rgba(65,55,71,0.05)] transition hover:-translate-y-0.5 hover:text-hub-primary"
            >
              <Bell size={17} />
              {state.notifications.some((item) => !item.isRead) && (
                <span className="absolute right-2.5 top-2.5 size-1.5 rounded-full bg-[#B46D9E] ring-2 ring-white" />
              )}
            </Link>
          </header>
          <ActivityFeed />
        </section>

        <aside className="hidden self-start space-y-5 xl:sticky xl:top-7 xl:block">
          <section className="rounded-[18px] border border-hub-border bg-white p-4">
            <div className="flex items-center gap-3">
              <Avatar
                name={state.profile.name}
                size="lg"
                className="border-2 border-white bg-hub-lavender-surface text-hub-primary-deep shadow-[0_0_0_1px_#F0E5ED]"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-hub-heading">
                  {state.profile.name}
                </p>
                <p className="mt-0.5 truncate text-xs text-hub-muted">@alexmorgan</p>
              </div>
              <Link
                href="/profile/demo"
                aria-label="View profile"
                className="flex size-8 items-center justify-center rounded-full text-hub-muted hover:bg-hub-primary-wash hover:text-hub-primary"
              >
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </section>

          <section className="rounded-[18px] border border-hub-border bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-hub-heading">Suggested for you</h2>
              <Link href="/explore" className="text-[11px] font-semibold text-hub-primary">
                See all
              </Link>
            </div>
            <div className="space-y-3">
              {suggestions.map((person) => (
                <div key={person.id} className="flex items-center gap-2.5">
                  <Link href={`/profile/${person.id}`}>
                    <Avatar name={person.name} size="md" className={person.color} />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/profile/${person.id}`}
                      className="block truncate text-xs font-semibold text-hub-heading hover:text-hub-primary"
                    >
                      {person.name}
                    </Link>
                    <p className="mt-0.5 truncate text-[10px] text-hub-muted">{person.role}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => actions.requestConnection(person.id)}
                    className="flex h-8 items-center gap-1 rounded-full bg-hub-primary-wash px-3 text-[10px] font-bold text-hub-primary transition hover:bg-hub-primary-soft"
                  >
                    <Plus size={12} /> Follow
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[18px] border border-hub-border bg-white p-4">
            <h2 className="text-sm font-semibold text-hub-heading">Trending now</h2>
            <div className="mt-3 space-y-1">
              {["CreativeProcess", "WeekendStories", "SlowLiving", "CommunityDesign"].map((topic) => (
                <Link
                  key={topic}
                  href={`/explore?interest=${encodeURIComponent(topic)}`}
                  className="flex items-center justify-between rounded-xl px-2 py-2 transition hover:bg-hub-primary-wash"
                >
                  <span className="flex items-center gap-2 text-xs font-medium text-hub-heading">
                    <Hash size={13} className="text-hub-primary" />
                    {topic}
                  </span>
                  <ArrowUpRight size={13} className="text-hub-placeholder" />
                </Link>
              ))}
            </div>
          </section>

          <p className="px-1 text-[10px] leading-5 text-hub-placeholder">
            About · Help · Privacy · Terms · © 2026 ConnectHub
          </p>
        </aside>
      </div>
    </main>
  )
}
