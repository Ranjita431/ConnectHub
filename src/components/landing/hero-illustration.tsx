export function HeroIllustration() {
  return (
    <div
      className="heroCollage"
      role="img"
      aria-label="Friends spending time together, with a preview of a creative community"
    >
      <div className="heroPhoto heroPhotoMain">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=88"
          alt=""
          fetchPriority="high"
        />
      </div>
      <div className="heroPhoto heroPhotoSmall">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=88"
          alt=""
        />
      </div>
      <div className="heroTag heroTagTop">
        <span className="heroTagDot" aria-hidden="true" />
        The Open Studio
      </div>
      <div className="heroInterestTag">
        Illustration <span aria-hidden="true">·</span> Photo walks
      </div>
      <div className="heroProfileCard">
        <span className="heroProfileInitials" aria-hidden="true">
          SP
        </span>
        <span>
          <strong>Samira Patel</strong>
          <small>Illustrator · Zine maker</small>
        </span>
      </div>
      <div className="heroActivityCard">
        <span className="heroActivityIcon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span>
          <strong>Maya saved your print study</strong>
          <small>A shared creative spark</small>
        </span>
      </div>
    </div>
  )
}
