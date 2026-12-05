"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  House,
  Compass,
  UsersRound,
  MessageCircle,
  Bell,
  Settings,
  Network,
  Clapperboard,
  Search,
  PlusSquare,
} from "lucide-react"

import { Avatar } from "@/components/ui/avatar"
import { useDemoPlatform } from "@/lib/demo-platform-state"

const navigation = [
  { label: "Home", href: "/home", icon: House },
  { label: "Search", href: "/search", icon: Search },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Reels", href: "/reels", icon: Clapperboard },
  { label: "Messages", href: "/messages", icon: MessageCircle },
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Create", href: "/create", icon: PlusSquare },
  { label: "Connections", href: "/connections", icon: UsersRound },
]

export function AppSidebar() {
  const pathname = usePathname()
  const { state } = useDemoPlatform()

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  const settingsActive = isActive("/settings")
  const profileActive = pathname.startsWith("/profile")

  return (
    <aside className="border-hub-border-control bg-hub-surface sticky top-0 hidden h-screen w-[240px] shrink-0 flex-col border-r px-5 py-7 lg:flex">
      {/* Brand */}
      <Link
        href="/"
        aria-label="ConnectHub home"
        className="focus-visible:outline-hub-focus flex items-center gap-3 px-2 py-1 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <span className="bg-hub-primary-soft text-hub-brand-mark flex size-10 shrink-0 items-center justify-center rounded-xl">
          <Network size={21} strokeWidth={2} aria-hidden="true" />
        </span>

        <span className="text-hub-ink text-[21px] font-bold tracking-[-0.8px]">
          Connect<span className="text-hub-brand-mark">Hub</span>
        </span>
      </Link>

      {/* Navigation */}
      <nav aria-label="Primary navigation" className="mt-10 flex-1">
        <ul className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group focus-visible:outline-hub-focus relative flex min-h-[45px] items-center gap-3 rounded-lg px-3 text-[14px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none ${
                    active
                      ? "bg-hub-primary-soft text-hub-primary-hover font-semibold"
                      : "text-hub-muted hover:bg-hub-primary-wash hover:text-hub-ink font-medium"
                  }`}
                >
                  <Icon
                    size={21}
                    strokeWidth={active ? 2.2 : 1.8}
                    aria-hidden="true"
                    className="shrink-0"
                  />

                  <span>{item.label}</span>

                  {active && (
                    <span
                      className="bg-hub-primary absolute right-3 size-1.5 rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Settings */}
        <div className="border-hub-border-subtle mt-7 border-t pt-5">
          <Link
            href="/settings"
            aria-current={settingsActive ? "page" : undefined}
            className={`focus-visible:outline-hub-focus flex min-h-[45px] items-center gap-3 rounded-lg px-3 text-[14px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              settingsActive
                ? "bg-hub-primary-soft text-hub-primary-hover font-semibold"
                : "text-hub-muted hover:bg-hub-primary-wash hover:text-hub-ink font-medium"
            }`}
          >
            <Settings
              size={21}
              strokeWidth={settingsActive ? 2.2 : 1.8}
              aria-hidden="true"
            />
            <span>Settings</span>
          </Link>
        </div>
      </nav>

      {/* Profile */}
      <div className="border-hub-border-subtle border-t pt-5">
        <Link
          href="/profile/demo"
          aria-current={profileActive ? "page" : undefined}
          className={`focus-visible:outline-hub-focus flex items-center gap-3 rounded-xl px-2 py-3 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
            profileActive ? "bg-hub-primary-wash" : "hover:bg-hub-primary-wash"
          }`}
        >
          <Avatar
            name={state.profile.name}
            size="md"
            className="border-hub-border-control bg-hub-primary-soft text-hub-primary-hover shrink-0 border font-semibold"
          />

          <span className="min-w-0 flex-1">
            <span className="text-hub-ink block truncate text-[13px] font-semibold">
              {state.profile.name}
            </span>
            <span className="text-hub-muted mt-0.5 block text-[11px]">
              View profile
            </span>
          </span>
        </Link>
      </div>
    </aside>
  )
}
