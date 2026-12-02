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
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Create", href: "/create", icon: PlusSquare },
  { label: "Messages", href: "/messages", icon: MessageCircle },
  { label: "Connections", href: "/connections", icon: UsersRound },
]

export function AppSidebar() {
  const pathname = usePathname()
  const { state } = useDemoPlatform()

  return (
    <aside className="sticky top-0 hidden h-screen w-[224px] shrink-0 flex-col border-r border-hub-border bg-white px-5 py-7 lg:flex xl:w-[244px]">
      <Link
        href="/"
        aria-label="ConnectHub home"
        className="focus-visible:outline-hub-accent flex items-center gap-2.5 rounded-lg px-2 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <div className="flex size-10 items-center justify-center rounded-[14px] bg-[linear-gradient(135deg,#E9B5D0,#D7C2EF)] text-[#413747] shadow-[0_6px_18px_rgba(233,181,208,0.28)]">
          <Network size={19} aria-hidden="true" />
        </div>
        <span className="text-hub-ink text-[19px] font-bold tracking-[-0.04em]">
          Connect<span className="text-[#B46D9E]">Hub</span>
        </span>
      </Link>

      <nav aria-label="Primary navigation" className="mt-9 flex-1">
        <ul className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`)

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative flex min-h-11 items-center gap-3 rounded-xl px-3 text-[13px] font-medium transition-colors ${
                    isActive
                      ? "bg-hub-primary-wash text-hub-primary before:absolute before:top-2 before:bottom-2 before:left-[-20px] before:w-1 before:rounded-r-full before:bg-hub-primary"
                      : "hover:bg-hub-primary-wash hover:text-hub-ink text-[#68656f]"
                  } focus-visible:outline-hub-accent focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none`}
                >
                  <Icon
                    size={18}
                    strokeWidth={isActive ? 2.2 : 1.8}
                    aria-hidden="true"
                  />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="border-hub-divider-strong mt-5 border-t pt-4">
          <Link
            href="/settings"
            aria-current={pathname === "/settings" ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
              pathname === "/settings"
                ? "bg-hub-primary-faint text-hub-primary"
                : "hover:bg-hub-primary-wash hover:text-hub-ink text-[#68656f]"
            } focus-visible:outline-hub-accent focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none`}
          >
            <Settings size={18} strokeWidth={1.8} aria-hidden="true" />
            Settings
          </Link>
        </div>
      </nav>

      <div className="border-hub-border-subtle border-t pt-4">
        <Link
          href="/profile/demo"
          aria-current={pathname.startsWith("/profile") ? "page" : undefined}
          className="hover:bg-hub-lavender-surface focus-visible:outline-hub-accent flex items-center gap-3 rounded-xl p-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
        >
          <Avatar
            name={state.profile.name}
            size="md"
            className="text-hub-brand-mark bg-hub-avatar-lavender"
          />
          <div className="min-w-0 flex-1">
            <p className="text-hub-ink truncate text-xs font-semibold">
              {state.profile.name}
            </p>
            <p className="text-hub-subtle mt-0.5 truncate text-[10px]">
              Demo profile
            </p>
          </div>
        </Link>
      </div>
    </aside>
  )
}
