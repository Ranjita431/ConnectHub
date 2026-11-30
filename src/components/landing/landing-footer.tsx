import Link from "next/link"
import { BrandMark } from "./brand-mark"

const footerLinks = [
  { label: "The idea", href: "#introduction" },
  { label: "Discover", href: "#features" },
  { label: "Communities", href: "#communities" },
  { label: "People", href: "#people" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Preview", href: "#preview" },
  { label: "Explore", href: "/explore" },
]

export function LandingFooter() {
  return (
    <footer className="landingFooter">
      <div className="landingFooterInner mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="landingFooterTop">
          <div className="landingFooterBrand">
            <Link
              href="/"
              className="focus-visible:outline-hub-primary inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
              aria-label="ConnectHub home"
            >
              <BrandMark />
              <span className="text-lg font-bold tracking-[-0.045em] text-[var(--landing-ink)]">
                Connect<span className="text-hub-primary">Hub</span>
              </span>
            </Link>
            <p className="mt-4 text-[13px] leading-6 text-[var(--landing-muted)]">
              A place to find your people, follow your curiosity, and feel a
              little more connected.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="landingFooterLinks">
            {footerLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-hub-primary focus-visible:outline-hub-primary text-[13px] font-medium text-[var(--landing-muted)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/sign-in"
              className="hover:text-hub-primary focus-visible:outline-hub-primary text-[13px] font-medium text-[var(--landing-muted)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="hover:text-hub-primary focus-visible:outline-hub-primary text-[13px] font-medium text-[var(--landing-muted)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Create account
            </Link>
          </nav>
        </div>

        <div className="landingFooterBottom">
          <p>© 2026 ConnectHub. Built around what brings us together.</p>
          <p>Frontend prototype · Some destinations are previews.</p>
        </div>
      </div>
    </footer>
  )
}
