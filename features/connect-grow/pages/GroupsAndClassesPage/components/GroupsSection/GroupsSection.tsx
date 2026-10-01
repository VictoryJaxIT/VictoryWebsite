/** @edit-guide Groups and Classes: edit this section here; shared layout and actions live in components/content. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { SectionPhoto } from "@/components/content/SectionPhoto";
import { ActionLink } from "@/components/content/ActionLink";
import { PhotoCard } from "@/components/content/PhotoCard";
export function GroupsSection() {
  return (
    <SectionFrame id="groups">
      <SectionHeading
        id="groups"
        eyebrow="Find Community"
        title="Life is better together."
      />
      <div
        id="adultGroups"
        className="tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-12 tw:scroll-mt-24"
      >
        <SectionPhoto
          src="/assets/victory/47cd50759a81-life-group-nov-2025.avif"
          alt="Victory Life Group gathering around a meal"
        />
        <div>
          <h3 className="tw:mb-3 tw:font-heading tw:text-3xl">
            Groups for Adults
          </h3>
          <h4 className="tw:mb-2 tw:font-heading tw:text-2xl">Life Groups</h4>
          <p className="tw:mb-2 tw:leading-relaxed">
            Share life with people in a similar stage. With no set curriculum,
            Life Groups offer space for friendship, support and community. We
            can help you find a group.
          </p>
          <ActionLink href="/contact/" secondary compact>
            Find a Life Group
          </ActionLink>
          <p className="tw:mt-4 tw:mb-0 tw:leading-relaxed">
            Interested in Ladies of Victory or Choir and Handbells? Contact us
            for details about getting involved.
          </p>
        </div>
      </div>
      <h3
        id="kidsGroups"
        className="tw:mt-10 tw:mb-5 tw:font-heading tw:text-3xl tw:scroll-mt-24"
      >
        For Kids and Families
      </h3>
      <div className="tw:grid tw:gap-7 tw:md:grid-cols-2">
        <PhotoCard
          title="Mornings with Mommy"
          description="Enjoy activities with your children and meet other parents. This is time to learn and play together, rather than preschool or childcare."
          image="/assets/victory/790a4eebdc9c-mornings-with-mommy-marketing-pic.jpg"
          alt="Children enjoying a creative activity"
          href="/mwm/"
          label="Explore Mornings with Mommy"
        />
        <PhotoCard
          title="Youth Group"
          description="Build Christian friendships through monthly events and outings, primarily for students in grades 4 through 9."
          image="/assets/victory/255c65d645a9-signal-2025-01-21-130241_002-1024x768.jpeg"
          alt="Victory youth group gathering"
          href="/youth/"
          label="Explore Youth Group"
        />
      </div>
    </SectionFrame>
  );
}
