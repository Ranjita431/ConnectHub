"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Avatar } from "@/components/ui/avatar"
import type { DemoPerson } from "@/lib/demo-platform"
import { ConnectionActionButton } from "./connection-action-button"

export function PersonCard({
  person,
  compact = false,
}: {
  person: DemoPerson
  compact?: boolean
}) {
  return (
    <article
      className={`flex min-w-0 items-center gap-3 ${
        compact
          ? "border-hub-divider-soft border-b py-3 last:border-b-0"
          : `border-hub-border bg-hub-surface hover:border-hub-border-control rounded-2xl border p-4 shadow-[0_2px_10px_rgba(40,22,65,0.025)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(40,22,65,0.07)] motion-reduce:transition-none`
      } `}
    >
      <Avatar
        name={person.name}
        size={compact ? "md" : "lg"}
        className={person.color}
      />

      <div className="min-w-0 flex-1">
        <h3 className="text-hub-ink truncate text-sm font-semibold">
          <Link
            href={`/profile/${person.id}`}
            className="hover:text-hub-brand-mark focus-visible:outline-hub-focus rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {person.name}
          </Link>
        </h3>

        <p className="text-hub-subtle mt-0.5 truncate text-[11px]">
          {person.role}
        </p>

        {!compact && (
          <p className="text-hub-body-muted mt-2 line-clamp-2 text-xs leading-5">
            {person.bio}
          </p>
        )}

        <div className="mt-2 flex flex-wrap gap-1.5">
          {person.interests.slice(0, compact ? 2 : 3).map((interest) => (
            <span
              key={interest}
              className="border-hub-border bg-hub-surface-soft text-hub-body-muted rounded-full border px-2.5 py-1 text-[9px] font-medium"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1.5">
        <ConnectionActionButton personId={person.id} />

        {compact && (
          <Link
            href={`/profile/${person.id}`}
            className="text-hub-subtle hover:bg-hub-primary-soft hover:text-hub-brand-mark inline-flex min-h-7 items-center gap-1 rounded-full px-2 text-[10px] font-medium transition-colors"
          >
            Profile
            <ArrowUpRight size={12} aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  )
}
