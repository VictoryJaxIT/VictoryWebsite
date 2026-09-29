/** @edit-guide Preschool and Mornings with Mommy overview. Keep provider links external; no tour-booking action. */
import { HomeSection } from "../HomeSection";
import { HomeSectionHeading } from "../HomeSectionHeading";
import { HomeCard } from "../HomeCard";
import { HomeAction } from "../HomeAction";
import { heroConfig } from "@/features/home/config/hero";
export function FamiliesSection() {
  return (
    <HomeSection id="home-families">
      <HomeSectionHeading
        id="home-families"
        eyebrow="For Young Families"
        title="A place to learn and grow."
      >
        Whether you&apos;re looking for a preschool home for your child or
        opportunities to meet other parents, Victory is here to help.
      </HomeSectionHeading>
      <div className="tw:grid tw:gap-8 tw:md:grid-cols-2">
        <HomeCard
          title="Victory Preschool & VPK"
          description="Prepare for school through academic, social, emotional, physical and spiritual growth rooted in God's love."
          image={heroConfig.preschool.background}
          alt="Story time in a Victory classroom"
          href={heroConfig.preschool.link}
          label="Explore VPK"
        />
        <HomeCard
          title="Mornings with Mommy"
          description="Enjoy activities with your children and meet other parents. It isn't preschool or childcare. It's time to learn and play together."
          image="/assets/victory/790a4eebdc9c-mornings-with-mommy-marketing-pic.jpg"
          alt="Children enjoying a creative activity"
          href="/mwm/"
          label="Explore Mornings with Mommy"
        />
      </div>
      <div className="tw:mt-6 tw:flex tw:flex-wrap tw:gap-2">
        <HomeAction href="https://www.victorypreschool.org/" secondary>
          All Preschool Programs
        </HomeAction>
        <HomeAction href="mailto:director@victorylutheran.org" secondary>
          Contact Our Director
        </HomeAction>
      </div>
    </HomeSection>
  );
}
