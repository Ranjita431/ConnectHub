import Link from "next/link"
import {
  ArrowUpRight,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Sparkles,
  UsersRound,
} from "lucide-react"
import { demoPeople, initialDemoPlatformState } from "@/lib/demo-platform"
import { LandingReveal } from "./landing-reveal"

function getPreviewContent() {
  const featuredPost = initialDemoPlatformState.posts[0]

  if (!featuredPost) {
    throw new Error("The ConnectHub demo preview has no featured post.")
  }

  const featuredAuthor = demoPeople.find(
    (person) => person.id === featuredPost.authorId,
  )
  const featuredCommunity = initialDemoPlatformState.communities.find(
    (community) => community.id === featuredPost.communityId,
  )

  if (!featuredAuthor || !featuredCommunity) {
    throw new Error(
      "The ConnectHub demo preview is missing its featured post data.",
    )
  }

  return { featuredPost, featuredAuthor, featuredCommunity }
}

const { featuredPost, featuredAuthor, featuredCommunity } = getPreviewContent()

export function LandingProductPreview() {
  return (
    <section
      id="preview"
      className="productSection scroll-mt-24"
      aria-labelledby="preview-title"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="productLayout">
          <LandingReveal className="productCopy">
            <p className="sectionEyebrow">A look inside ConnectHub</p>
            <h2 id="preview-title" className="editorial-heading productTitle">
              A shared interest is only the beginning.
            </h2>
            <p className="productDescription">
              Find a conversation that feels like you, meet the people behind
              it, and join in whenever you&apos;re ready.
            </p>
            <Link href="/home" className="productLink">
              See the demo space
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <div className="productAside" aria-hidden="true">
              <span>01</span>
              <span className="productAsideLine" />A closer look at the little
              things that bring us together
            </div>
          </LandingReveal>

          <LandingReveal className="productWindow" delay={0.1}>
            <div className="productWindowTop">
              <div className="productWindowBrand">
                <span className="productWindowMark">
                  <UsersRound size={15} aria-hidden="true" />
                </span>
                <span>ConnectHub</span>
              </div>
              <span className="productWindowGreeting">Your community</span>
              <span className="productCreateIcon" aria-hidden="true">
                <Plus size={17} aria-hidden="true" />
              </span>
            </div>

            <div className="productWindowBody">
              <aside className="productSidebar" aria-label="Community preview">
                <p>Your spaces</p>
                {initialDemoPlatformState.communities
                  .slice(0, 3)
                  .map((community) => (
                    <div className="productSpace" key={community.id}>
                      <span
                        className={`productSpaceIcon space-${community.style}`}
                      >
                        {community.name.slice(0, 1)}
                      </span>
                      <span>{community.name}</span>
                    </div>
                  ))}
                <div className="productSidebarNote">
                  <span className="productOnlineDot" />
                  Made for what you love
                </div>
              </aside>

              <div className="productFeed">
                <div className="productFeedHeading">
                  <div>
                    <span className="productFeedEyebrow">
                      A conversation in
                    </span>
                    <h3>{featuredCommunity.name}</h3>
                  </div>
                  <MoreHorizontal size={19} aria-hidden="true" />
                </div>

                <article className="productPost">
                  <div className="productPostAuthor">
                    <span className="productAvatar" aria-hidden="true">
                      MC
                    </span>
                    <span>
                      <strong>{featuredAuthor.name}</strong>
                      <small>
                        {featuredAuthor.role} · {featuredPost.createdAt}
                      </small>
                    </span>
                  </div>
                  {featuredPost.prompt && (
                    <p className="productPostPrompt">{featuredPost.prompt}</p>
                  )}
                  <p className="productPostMessage">{featuredPost.message}</p>
                  <div className="productPostImage" aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=84"
                      alt=""
                      loading="lazy"
                    />
                    <span>In progress, together</span>
                  </div>
                  <div className="productPostActions">
                    <span>
                      <Heart size={15} aria-hidden="true" />{" "}
                      {featuredPost.likeCount}
                    </span>
                    <span>
                      <MessageCircle size={15} aria-hidden="true" /> Join the
                      conversation
                    </span>
                  </div>
                </article>
              </div>
            </div>

            <div className="productFloatingNote">
              <span className="productNoteIcon" aria-hidden="true">
                <Sparkles size={15} aria-hidden="true" />
              </span>
              <span>
                <strong>Something in common</strong>
                <small>That&apos;s a lovely place to start.</small>
              </span>
            </div>
          </LandingReveal>
        </div>
      </div>
    </section>
  )
}
