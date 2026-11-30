import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { demoPeople, initialDemoPlatformState } from "@/lib/demo-platform"
import { LandingReveal } from "./landing-reveal"

const profilePhotos: Record<string, string> = {
  "samira-patel":
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=82",
  "jordan-lee":
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=82",
  "noa-williams":
    "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&q=82",
}

const personOrder = ["jordan-lee", "noa-williams", "samira-patel"]
const people = demoPeople
  .filter((person) => personOrder.includes(person.id))
  .sort(
    (first, second) =>
      personOrder.indexOf(first.id) - personOrder.indexOf(second.id),
  )

export function LandingPeople() {
  return (
    <section
      id="people"
      className="peopleSection"
      aria-labelledby="people-title"
    >
      <div className="peopleEditorial mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <LandingReveal className="peopleIntro">
          <p className="sectionEyebrow">People with your kind of curiosity</p>
          <h2 id="people-title" className="editorial-heading">
            Good conversations start with common ground.
          </h2>
          <p>
            Meet a few fictional members from the ConnectHub demo and see what
            they enjoy.
          </p>
          <Link href="/explore" className="peopleExplore">
            Explore people <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </LandingReveal>

        <LandingReveal className="peopleList" delay={0.08}>
          {people.map((person) => {
            const sharedInterests = person.interests.filter((interest) =>
              initialDemoPlatformState.profile.interests.some(
                (profileInterest) =>
                  profileInterest.toLowerCase() === interest.toLowerCase(),
              ),
            )

            return (
              <article className="personRow" key={person.id}>
                <Link
                  href={`/profile/${person.id}`}
                  className="personAvatar"
                  aria-label={`View ${person.name}'s profile`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={profilePhotos[person.id]}
                    alt={`${person.name}, ${person.role}`}
                    loading="lazy"
                  />
                </Link>
                <div className="personRowDetails">
                  <h3>{person.name}</h3>
                  <p className="personRole">{person.role}</p>
                  <p className="personBio">{person.bio}</p>
                  <p className="personCommonLabel">
                    {sharedInterests.length ? "In common" : "Interests"}
                  </p>
                  <div className="personInterestTags">
                    {(sharedInterests.length
                      ? sharedInterests
                      : person.interests
                    )
                      .slice(0, 2)
                      .map((interest) => (
                        <span
                          className={
                            sharedInterests.length ? "isShared" : undefined
                          }
                          key={interest}
                        >
                          {interest}
                        </span>
                      ))}
                  </div>
                </div>
                <Link
                  href={`/profile/${person.id}`}
                  className="personConnect"
                  aria-label={`View ${person.name}'s profile to connect`}
                >
                  Connect
                </Link>
              </article>
            )
          })}
        </LandingReveal>
      </div>
    </section>
  )
}
