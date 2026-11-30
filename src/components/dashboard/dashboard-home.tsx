
"use client"

import { Search, Bell, Plus, Users } from "lucide-react"
import Link from "next/link"
import { ActivityFeed } from "./activity-feed"
import { CommunityDiscovery } from "./community-discovery"
import { PeopleSuggestions } from "./people-suggestions"

export function DashboardHome() {
  return (
    <main className="dashboard-shell -mx-4 -my-6 min-h-screen px-4 py-6 sm:-mx-8 sm:px-8 sm:py-8">
      <div className="dashboard-panel mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-8">

        {/* MAIN FEED */}
        <section className="min-w-0 space-y-5">
          <header className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#BD83C9] uppercase">
                Your community
              </p>

              <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#482A60] sm:text-3xl">
                Your Feed
              </h1>

              <p className="mt-1 text-sm text-[#746B79]">
                Discover what's happening in your community.
              </p>
            </div>

            <Link
              href="/notifications"
              aria-label="Notifications"
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#EFD FEA] bg-white text-[#8151A5] shadow-sm transition hover:bg-[#FFF5F8]"
            >
              <Bell size={18} />
            </Link>
          </header>

          <ActivityFeed />
        </section>

        {/* RIGHT SIDEBAR */}
        <aside className="min-w-0 space-y-5">

          {/* SEARCH */}
          <div className="flex items-center gap-2 rounded-2xl border border-[#EFDFEA] bg-white px-4 py-3 transition focus-within:border-[#BD83C9] focus-within:ring-2 focus-within:ring-[#BD83C9]/15">
            <Search size={17} className="shrink-0 text-[#A28CA9]" />

            <input
              type="search"
              placeholder="Search ConnectHub..."
              aria-label="Search ConnectHub"
              className="min-w-0 flex-1 bg-transparent text-sm text-[#482A60] outline-none placeholder:text-[#A28CA9]"
            />

            <button
              type="button"
              aria-label="Create a post"
              onClick={() =>
                document.getElementById("post-caption")?.focus()
              }
              className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#8151A5] text-white transition hover:bg-[#482A60]"
            >
              <Plus size={18} />
            </button>
          </div>

          {/* COMMUNITY DISCOVERY */}
          <section className="rounded-2xl border border-[#EFDFEA] bg-white p-4 shadow-[0_3px_16px_rgba(72,42,96,0.035)]">
            <CommunityDiscovery />
          </section>

          {/* PEOPLE SUGGESTIONS */}
          <section className="rounded-2xl border border-[#EFDFEA] bg-white p-4 shadow-[0_3px_16px_rgba(72,42,96,0.035)]">
            <h2 className="mb-4 text-base font-bold text-[#482A60]">
              People you may know
            </h2>

            <PeopleSuggestions />
          </section>

          {/* COMMUNITY CTA */}
          <section className="rounded-2xl border border-[#E9B5D1]/60 bg-[#FCEEF5] p-5">
            <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-white text-[#8151A5]">
              <Users size={19} />
            </div>

            <h2 className="text-base font-bold text-[#482A60]">
              Find your community
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#746B79]">
              Discover people who share your interests and passions.
            </p>

            <Link
              href="/communities"
              className="mt-4 inline-flex min-h-9 items-center justify-center rounded-full bg-[#8151A5] px-4 text-xs font-semibold text-white transition hover:bg-[#482A60]"
            >
              Explore spaces
            </Link>
          </section>
        </aside>
      </div>
    </main>
  )
}
