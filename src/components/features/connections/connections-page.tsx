"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Check, MessageCircle, Search, UserRoundX, X } from "lucide-react"

import { EmptyState } from "@/components/feedback/empty-state"
import { DemoNote } from "@/components/features/shared/demo-note"
import { PageHeader } from "@/components/features/shared/page-header"
import { PersonCard } from "@/components/features/shared/person-card"
import {
  SegmentedTabs,
  TabPanel,
} from "@/components/features/shared/segmented-tabs"
import { Avatar } from "@/components/ui/avatar"
import { demoPeople } from "@/lib/demo-platform"
import { useDemoPlatform } from "@/lib/demo-platform-state"

const tabDefinitions = [
  { id: "connections", label: "Connections" },
  { id: "received", label: "Received" },
  { id: "sent", label: "Sent" },
  { id: "suggestions", label: "Suggestions" },
]

function findPeople(ids: string[]) {
  return ids.flatMap((id) => {
    const person = demoPeople.find((candidate) => candidate.id === id)
    return person ? [person] : []
  })
}

export function ConnectionsPage() {
  const [activeTab, setActiveTab] = useState("connections")
  const [query, setQuery] = useState("")
  const [confirmRemovalId, setConfirmRemovalId] = useState<string | null>(null)

  const { state, actions } = useDemoPlatform()
  const normalizedQuery = query.trim().toLowerCase()

  const connectedPeople = useMemo(
    () => findPeople(state.connectedPersonIds),
    [state.connectedPersonIds],
  )

  const receivedPeople = useMemo(
    () => findPeople(state.receivedRequestIds),
    [state.receivedRequestIds],
  )

  const sentPeople = useMemo(
    () => findPeople(state.sentRequestIds),
    [state.sentRequestIds],
  )

  const suggestions = demoPeople.filter(
    (person) =>
      !state.connectedPersonIds.includes(person.id) &&
      !state.receivedRequestIds.includes(person.id) &&
      !state.sentRequestIds.includes(person.id),
  )

  const matches = (person: (typeof demoPeople)[number]) =>
    `${person.name} ${person.role} ${person.interests.join(" ")}`
      .toLowerCase()
      .includes(normalizedQuery)

  const visibleConnected = connectedPeople.filter(matches)
  const visibleReceived = receivedPeople.filter(matches)
  const visibleSent = sentPeople.filter(matches)
  const visibleSuggestions = suggestions.filter(matches)

  const tabs = tabDefinitions.map((tab) => ({
    ...tab,
    count:
      tab.id === "connections"
        ? connectedPeople.length
        : tab.id === "received"
          ? receivedPeople.length
          : tab.id === "sent"
            ? sentPeople.length
            : suggestions.length,
  }))

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6">
      <PageHeader
        eyebrow="YOUR COMMUNITY"
        title="Find your people."
        description="Stay connected with familiar faces and discover people who share your interests."
        action={
          <Link
            href="/explore"
            className="bg-hub-primary text-hub-night-foreground hover:bg-hub-primary-hover focus-visible:outline-hub-focus inline-flex min-h-10 items-center justify-center rounded-full px-5 text-xs font-semibold shadow-[0_3px_12px_rgba(110,25,198,0.16)] transition-all duration-200 hover:shadow-[0_5px_16px_rgba(110,25,198,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
          >
            Discover people
          </Link>
        }
      />

      {/* TABS AND SEARCH */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <SegmentedTabs
          ariaLabel="Connection lists"
          idPrefix="connections"
          items={tabs}
          value={activeTab}
          onChange={(value) => {
            setActiveTab(value)
            setConfirmRemovalId(null)
          }}
        />

        <label className="relative block w-full lg:max-w-xs">
          <span className="sr-only">Search connections</span>

          <Search
            size={16}
            className="text-hub-muted pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2"
            aria-hidden="true"
          />

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search people..."
            className="border-hub-border-control bg-hub-surface text-hub-ink placeholder:text-hub-placeholder focus:border-hub-primary focus:ring-hub-primary/10 h-11 w-full rounded-full border pr-4 pl-10 text-xs transition-all duration-200 outline-none focus:ring-4 motion-reduce:transition-none"
          />
        </label>
      </div>

      {/* CONNECTION CONTENT */}
      <TabPanel
        idPrefix="connections"
        value={activeTab}
        className="border-hub-border bg-hub-surface min-h-64 rounded-2xl border p-4 shadow-[0_2px_12px_rgba(40,22,65,0.025)] sm:p-6"
      >
        {/* CONNECTIONS TAB */}
        {activeTab === "connections" && (
          <section aria-label="Your connections">
            <div className="mb-5">
              <p className="text-hub-brand-mark text-[10px] font-semibold tracking-[0.14em] uppercase">
                YOUR PEOPLE
              </p>

              <h2 className="text-hub-ink mt-1 text-lg font-semibold tracking-tight">
                Your connections
              </h2>

              <p className="text-hub-muted mt-1 text-xs">
                People you&apos;re already connected with.
              </p>
            </div>

            {visibleConnected.length ? (
              <ul className="divide-hub-divider-soft divide-y">
                {visibleConnected.map((person) => (
                  <li
                    key={person.id}
                    className="flex flex-wrap items-center gap-3 py-4 first:pt-0 last:pb-0"
                  >
                    <Avatar
                      name={person.name}
                      size="md"
                      className={person.color}
                    />

                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/profile/${person.id}`}
                        className="text-hub-ink hover:text-hub-brand-mark text-sm font-semibold transition-colors"
                      >
                        {person.name}
                      </Link>

                      <p className="text-hub-muted mt-0.5 truncate text-xs">
                        {person.role} Â·{" "}
                        {person.interests.slice(0, 2).join(", ")}
                      </p>
                    </div>

                    {confirmRemovalId === person.id ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-hub-muted text-[10px]">
                          Remove this connection?
                        </span>

                        <button
                          type="button"
                          onClick={() => {
                            actions.removeConnection(person.id)
                            setConfirmRemovalId(null)
                          }}
                          className="bg-hub-danger-soft text-hub-danger hover:bg-hub-danger-soft min-h-9 rounded-full px-3 text-[10px] font-semibold transition-colors"
                        >
                          Remove
                        </button>

                        <button
                          type="button"
                          aria-label="Cancel removing connection"
                          onClick={() => setConfirmRemovalId(null)}
                          className="text-hub-muted hover:bg-hub-primary-wash flex size-9 items-center justify-center rounded-full transition-colors"
                        >
                          <X size={14} aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/messages?person=${person.id}`}
                          className="bg-hub-primary-soft text-hub-brand-mark hover:bg-hub-primary-hover-wash inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-[10px] font-semibold transition-colors"
                        >
                          <MessageCircle size={13} aria-hidden="true" />
                          Message
                        </Link>

                        <button
                          type="button"
                          aria-label={`Remove ${person.name} from connections`}
                          onClick={() => setConfirmRemovalId(person.id)}
                          className="text-hub-muted hover:bg-hub-danger-soft hover:text-hub-danger flex size-9 items-center justify-center rounded-full transition-all"
                        >
                          <UserRoundX size={15} aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                title="Your network is ready to grow"
                description="Connect with people who share an interest or a good conversation."
                action={
                  <Link
                    href="/explore"
                    className="text-hub-brand-mark text-xs font-semibold hover:underline"
                  >
                    Explore people
                  </Link>
                }
              />
            )}
          </section>
        )}

        {/* RECEIVED REQUESTS TAB */}
        {activeTab === "received" && (
          <section aria-label="Received connection requests">
            <div className="mb-5">
              <p className="text-hub-brand-mark text-[10px] font-semibold tracking-[0.14em] uppercase">
                CONNECTION INVITATIONS
              </p>

              <h2 className="text-hub-ink mt-1 text-lg font-semibold tracking-tight">
                Requests for you
              </h2>

              <p className="text-hub-muted mt-1 text-xs">
                People who would like to connect with you.
              </p>
            </div>

            {visibleReceived.length ? (
              <ul className="space-y-3">
                {visibleReceived.map((person) => (
                  <li
                    key={person.id}
                    className="border-hub-border bg-hub-surface hover:bg-hub-primary-wash flex flex-wrap items-center gap-3 rounded-2xl border p-3 transition-colors sm:p-4"
                  >
                    <Avatar
                      name={person.name}
                      size="md"
                      className={person.color}
                    />

                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/profile/${person.id}`}
                        className="text-hub-ink hover:text-hub-brand-mark text-sm font-semibold transition-colors"
                      >
                        {person.name}
                      </Link>

                      <p className="text-hub-muted mt-0.5 text-xs">
                        {person.role}
                      </p>

                      <p className="text-hub-brand-mark mt-1 text-[10px]">
                        {person.interests.slice(0, 3).join(" Â· ")}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => actions.declineConnection(person.id)}
                        className="border-hub-border-control text-hub-muted hover:bg-hub-primary-wash min-h-9 rounded-full border px-3 text-[10px] font-semibold transition-colors"
                      >
                        Decline
                      </button>

                      <button
                        type="button"
                        onClick={() => actions.acceptConnection(person.id)}
                        className="bg-hub-primary text-hub-night-foreground hover:bg-hub-primary-hover inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-[10px] font-semibold transition-colors"
                      >
                        <Check size={13} aria-hidden="true" />
                        Accept
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                title="No new requests"
                description="When someone asks to connect, you can review it here."
              />
            )}
          </section>
        )}

        {/* SENT REQUESTS TAB */}
        {activeTab === "sent" && (
          <section aria-label="Sent connection requests">
            <div className="mb-5">
              <p className="text-hub-brand-mark text-[10px] font-semibold tracking-[0.14em] uppercase">
                YOUR INVITATIONS
              </p>

              <h2 className="text-hub-ink mt-1 text-lg font-semibold tracking-tight">
                Requests you sent
              </h2>

              <p className="text-hub-muted mt-1 text-xs">
                Keep track of your pending connection requests.
              </p>
            </div>

            {visibleSent.length ? (
              <div className="divide-hub-divider-soft divide-y">
                {visibleSent.map((person) => (
                  <PersonCard key={person.id} person={person} compact />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No pending requests"
                description="Requests you send will stay here until they are accepted or cancelled."
              />
            )}
          </section>
        )}

        {/* SUGGESTIONS TAB */}
        {activeTab === "suggestions" && (
          <section aria-label="People suggestions">
            <div className="mb-5">
              <p className="text-hub-brand-mark text-[10px] font-semibold tracking-[0.14em] uppercase">
                DISCOVER PEOPLE
              </p>

              <h2 className="text-hub-ink mt-1 text-lg font-semibold tracking-tight">
                People you may know
              </h2>

              <p className="text-hub-muted mt-1 text-xs">
                Find new people and start building connections.
              </p>
            </div>

            {visibleSuggestions.length ? (
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {visibleSuggestions.map((person) => (
                  <PersonCard key={person.id} person={person} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No suggestions match"
                description="Clear your search or visit Explore to discover more sample profiles."
                action={
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-hub-brand-mark text-xs font-semibold hover:underline"
                  >
                    Clear search
                  </button>
                }
              />
            )}
          </section>
        )}
      </TabPanel>

      <DemoNote>
        Connection requests and relationship changes are local examples only.
      </DemoNote>
    </div>
  )
}
