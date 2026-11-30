import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { LandingReveal } from "./landing-reveal"

export function LandingCta() {
  return (
    <section
      id="about"
      className="finalCta relative isolate overflow-hidden text-white"
      aria-labelledby="cta-title"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="finalCtaImage"
        src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1800&q=88"
        alt=""
        loading="lazy"
      />
      <div className="finalCtaOverlay" />
      <div className="finalCtaInner mx-auto flex min-h-[440px] max-w-[1320px] items-center px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <LandingReveal className="relative z-10 max-w-3xl">
          <p className="text-[10px] font-semibold tracking-[0.18em] text-white/75 uppercase">
            Your place is waiting
          </p>
          <h2
            id="cta-title"
            className="editorial-heading mt-4 text-[clamp(3rem,7vw,6.5rem)] leading-[0.92]"
          >
            Come as you are.
            <br />
            <span className="ctaAccent">Find your people.</span>
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-white/80 sm:text-base">
            Bring the things you love. Find the people who make them even
            better.
          </p>
          <Link href="/sign-up" className="finalCtaButton">
            Join ConnectHub
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </LandingReveal>
      </div>
    </section>
  )
}
