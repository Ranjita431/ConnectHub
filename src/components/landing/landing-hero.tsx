
"use client"

import { useRef } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react"
import Link from "next/link"
import { ArrowDown, ArrowRight } from "lucide-react"
import { HeroIllustration } from "./hero-illustration"

export function LandingHero() {
  const heroRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const illustrationY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 85],
  )

  const illustrationRotate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -3],
  )

  return (
    <section
      ref={heroRef}
      className="landingHero"
      aria-labelledby="hero-title"
    >
      <div className="landingHeroInner mx-auto grid max-w-[1320px] items-center gap-6 px-5 py-14 sm:px-8 sm:py-16 lg:min-h-[690px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-4 lg:px-10 lg:py-14">
        <motion.div
          className="relative z-10 max-w-[640px]"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="text-hub-primary mb-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.17em] uppercase sm:text-xs">
            A community for what moves you
          </p>

          <h1
            id="hero-title"
            className="editorial-heading max-w-[650px] text-[clamp(3.1rem,7.2vw,6.35rem)] leading-[0.96] text-[var(--landing-ink)]"
          >
            Find your
            <br />
            people. Make
            <br />
            <span className="serifAccent">room for more.</span>
          </h1>

          <p className="mt-7 max-w-[460px] text-[15px] leading-7 text-[var(--landing-muted)] sm:text-base sm:leading-8">
            The best connections start with something in common. Discover
            communities, meet people with your kind of curiosity, and see where
            an idea takes you.
          </p>

          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
            <Link
              href="/sign-up"
              className="group bg-hub-primary hover:bg-hub-primary-hover focus-visible:outline-hub-primary inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3"
            >
              Find your place
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <a
              href="#communities"
              className="hover:text-hub-primary focus-visible:outline-hub-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-[var(--landing-ink)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-3"
            >
              Take a look
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>

          <p className="heroFootnote">
            A welcoming space for people, ideas, and shared interests.
          </p>
        </motion.div>

        <motion.div
          className="heroIllustrationMotion relative mx-auto w-full max-w-[570px] lg:-mr-2"
          initial={{ opacity: 0, y: 45, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1,
            delay: shouldReduceMotion ? 0 : 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ y: illustrationY, rotate: illustrationRotate }}
        >
          <HeroIllustration />
        </motion.div>
      </div>

      <motion.p
        className="heroClosingLine mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.7 }}
      >
        A little curiosity can open up a whole new circle.
      </motion.p>
    </section>
  )
}
