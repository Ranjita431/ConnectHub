
"use client"

import { ActivityFeed } from "./activity-feed"
import { CommunityDiscovery } from "./community-discovery"
import { PeopleSuggestions } from "./people-suggestions"

export function DashboardHome() {
  return (
    <div className="bg-hub-canvas -mx-4 -my-6 min-h-full px-4 py-6 sm:-mx-8 sm:px-8 sm:py-7 lg:pb-8">
      <div className="mx-auto w-full max-w-[1440px] space-y-5">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(270px,0.8fr)]">
          <ActivityFeed />

          <aside
            aria-label="Discover people and communities"
            className="min-w-0 space-y-6"
          >
            <CommunityDiscovery />
            <PeopleSuggestions />
          </aside>
        </div>

        <p className="text-hub-muted pb-2 text-center text-[10px] leading-5">
          Demo workspace · Sample activity and profiles are illustrative;
          nothing is saved.
        </p>
      </div>
    </div>
  )
}
