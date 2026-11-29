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
        Whatever stage you&apos;re at in your walk of faith, find opportunities
        to grow and get connected at Victory.
      </HomeSectionHeading>
      <div className="tw:grid tw:gap-6 tw:md:grid-cols-3">
        <HomeCard
          title="Groups"
          description="Build friendships, enjoy shared interests, and use your gifts to serve our Savior."
          image="/assets/victory/47cd50759a81-life-group-nov-2025.avif"
          alt="Victory life group members sharing a meal"
          href="/connect/"
          label="Explore Groups"
        />
        <HomeCard
          title="Bible Studies"
          description="Grow in knowledge of God and his Word, and explore what his promises mean for your life."
          image="/assets/victory/b564590ea5e9-bible-class-1024x683.jpg"
          alt="A Bible class gathering at Victory"
          href="/study/"
          label="Explore Bible Studies"
        />
        <HomeCard
          title="Get Involved"
          description="Explore opportunities to serve, learn about membership, and find your place in the Victory church family."
          image="/assets/victory/76e4e3178508-297780743_2218018161692521_8479771850967803450_n-1024x768.jpg"
          alt="Worship at Victory"
          href="/next/"
          label="Explore Next Steps"
        />
      </div>
    </HomeSection>
  );
}
