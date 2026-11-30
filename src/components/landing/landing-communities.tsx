import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { LandingReveal } from "./landing-reveal"

export function LandingCommunities() {
  return (
    <section
      id="communities"
      className="communitySection scroll-mt-24"
      aria-labelledby="communities-title"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <LandingReveal className="communityHeader">
          <div>
            <p className="sectionEyebrow">Around a shared table</p>
            <h2
              id="communities-title"
              className="editorial-heading mt-4 max-w-[720px] text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.96]"
            >
              Communities feel more human when there&apos;s a story inside.
            </h2>
          </div>
          <Link href="/communities" className="communityLink">
            Browse communities
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </LandingReveal>

        <LandingReveal className="communityShowcase" delay={0.08}>
          <Link href="/explore" className="communityFeature">
            <div className="communityFeatureImage" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=85"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="communityFeatureCopy">
              <span>OUTDOORS · A SAMPLE COMMUNITY</span>
              <h3>Field Notes Club</h3>
              <p>
                For the walks, small discoveries, and stories worth bringing
                back.
              </p>
            </div>
            <ArrowUpRight
              className="communityArrow"
              size={20}
              aria-hidden="true"
            />
          </Link>

          <div className="communityEditorial">
            <Link href="/explore" className="communityNote">
              <span className="communityNoteLabel">BOOK CLUB</span>
              <blockquote>
                “The conversation kept going long after the last page.”
              </blockquote>
              <span className="communityNoteMeta">
                The Margin Notes · books & ideas
              </span>
            </Link>
            <Link href="/explore" className="communitySquare">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=85"
                alt=""
                loading="lazy"
              />
              <span>Open Studio</span>
            </Link>
          </div>
        </LandingReveal>
      </div>
    </section>
  )
}
