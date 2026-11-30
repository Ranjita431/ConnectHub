import { ArrowDownRight, Sparkles } from "lucide-react"
import { LandingReveal } from "./landing-reveal"

export function LandingIntro() {
  return (
    <section
      id="introduction"
      className="introSection scroll-mt-24"
      aria-labelledby="intro-title"
    >
      <LandingReveal className="introInner mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="introMark" aria-hidden="true">
          <Sparkles size={16} />
        </div>
        <p className="sectionEyebrow">A little more human, by design</p>
        <h2 id="intro-title" className="editorial-heading introTitle">
          Not just more people.
          <br />
          <span className="serifAccent">More of your people.</span>
        </h2>
        <div className="introBottom">
          <p>
            ConnectHub brings shared interests to the front, making it easier to
            find a community, start a conversation, and let real connection grow
            at its own pace.
          </p>
          <a href="#features" aria-label="Continue to discover interests">
            <ArrowDownRight size={19} aria-hidden="true" />
          </a>
        </div>
      </LandingReveal>
    </section>
  )
}
