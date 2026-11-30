import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { LandingReveal } from "./landing-reveal"

const interests = [
  {
    title: "Weekend makers",
    category: "CREATIVE",
    image:
      "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1000&q=86",
    className: "masonryTall",
  },
  {
    title: "Quiet mornings",
    category: "SLOW LIVING",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=86",
    className: "masonryShort",
  },
  {
    title: "Under the stars",
    category: "OUTDOORS",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=86",
    className: "masonryMedium",
  },
  {
    title: "The reading room",
    category: "BOOKS",
    image:
      "https://images.unsplash.com/photo-1526243741027-444d633d7365?auto=format&fit=crop&w=900&q=86",
    className: "masonryWide",
  },
  {
    title: "Move together",
    category: "WELLNESS",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=86",
    className: "masonryShort",
  },
]

export function LandingFeatures() {
  return (
    <section
      id="features"
      className="interestSection scroll-mt-24"
      aria-labelledby="features-title"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <LandingReveal className="interestHeader">
          <div>
            <p className="sectionEyebrow">A good place to begin</p>
            <h2
              id="features-title"
              className="editorial-heading mt-4 max-w-xl text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.98]"
            >
              The things you love can bring you closer.
            </h2>
            <p className="interestDescription">
              Discover people and communities around the things you enjoy, and
              see where a shared interest can take you.
            </p>
          </div>
          <Link href="/explore" className="interestExplore">
            Explore all interests
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </LandingReveal>
        <LandingReveal className="interestMasonry" delay={0.08}>
          {interests.map((interest, index) => (
            <LandingReveal
              key={interest.title}
              className={`masonryReveal ${interest.className}`}
              delay={index * 0.06}
            >
              <Link
                href="/explore"
                className={`interestCard ${interest.className}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={interest.image} alt="" loading="lazy" />
                <span className="interestCategory">{interest.category}</span>
                <div className="interestCaption">
                  <h3>{interest.title}</h3>
                  <span className="interestCardArrow">
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </LandingReveal>
          ))}
        </LandingReveal>
      </div>
    </section>
  )
}
