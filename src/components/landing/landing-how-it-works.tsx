import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { LandingReveal } from "./landing-reveal"

const steps = [
  {
    number: "01",
    title: "Create your profile",
    description:
      "Share the interests, ideas, and little details that make you you.",
    href: "/sign-up",
    link: "Create your profile",
  },
  {
    number: "02",
    title: "Discover people and communities",
    description:
      "Find a fresh perspective, a familiar hobby, or a community to call yours.",
    href: "/explore",
    link: "Explore",
  },
  {
    number: "03",
    title: "Connect and participate",
    description:
      "Say hello, join a conversation, and make something happen together.",
    href: "/communities",
    link: "See communities",
  },
]

export function LandingHowItWorks() {
  return (
    <section
      id="how-it-works"
      className="howSection scroll-mt-24"
      aria-labelledby="how-title"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <LandingReveal className="howHeader">
          <p className="sectionEyebrow">How it works</p>
          <h2
            id="how-title"
            className="editorial-heading mt-4 text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.98]"
          >
            Three small steps.
            <br />
            One wider world.
          </h2>
        </LandingReveal>

        <LandingReveal className="stepsReveal" delay={0.08}>
          <ol className="steps mt-12 grid gap-9 lg:mt-16 lg:grid-cols-3 lg:gap-8">
            {steps.map((step) => (
              <li className="step" key={step.number}>
                <span className="stepNumber">{step.number}</span>
                <h3 className="mt-5 text-xl font-medium tracking-[-0.035em] text-[var(--landing-ink)] sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--landing-muted)]">
                  {step.description}
                </p>
                <Link
                  href={step.href}
                  className="group text-hub-primary focus-visible:outline-hub-primary mt-4 inline-flex items-center gap-2 text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {step.link}
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </LandingReveal>
      </div>
    </section>
  )
}
