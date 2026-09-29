/** @edit-guide Three coordinated paths into church life. Edit card copy and links here. */
import { HomeSection } from "../HomeSection";
import { HomeSectionHeading } from "../HomeSectionHeading";
import { HomeCard } from "../HomeCard";
export function ConnectSection() {
  return (
    <HomeSection id="home-connect">
      <HomeSectionHeading
        id="home-connect"
        eyebrow="Connect & Grow"
        title="Find your next step."
      >
        Whatever stage you&apos;re at in your walk of faith, find opportunities to
        grow and get connected at Victory.
      </HomeSectionHeading>
      <div className="tw:grid tw:gap-6 tw:md:grid-cols-3">
        <HomeCard
          title="Groups"
          description="Build friendships, enjoy shared interests, and use your gifts to serve our Savior."
          image="/assets/victory/fb4a2c3f49a4-naassom-azevedo-Q_Sei-TqSlc-unsplash-1024x764.jpg"
          alt="Friends spending time together"
          href="/connect/"
          label="Explore Groups"
        />
        <HomeCard
          title="Bible Studies"
          description="Grow in knowledge of God and his Word, and explore what his promises mean for your life."
          image="/assets/victory/84c4100d0b4a-sincerely-media-dGxOgeXAXm8-unsplash-1024x683.jpg"
          alt="Studying Scripture"
          href="/study/"
          label="Explore Bible Studies"
        />
        <HomeCard
          title="Next Steps"
          description="Discover ways to become involved in the life and ministry of Victory."
          image="/assets/victory/76e4e3178508-297780743_2218018161692521_8479771850967803450_n-1024x768.jpg"
          alt="Worship at Victory"
          href="/next/"
          label="Find Your Next Step"
        />
      </div>
    </HomeSection>
  );
}
