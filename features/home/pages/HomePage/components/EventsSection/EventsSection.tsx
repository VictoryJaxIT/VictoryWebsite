/** @edit-guide Featured event reuses heroConfig.event so both homepage placements stay synchronized. */
import { HomeSection } from "../HomeSection";
import { HomeSectionHeading } from "../HomeSectionHeading";
import { HomePhoto } from "../HomePhoto";
import { HomeAction } from "../HomeAction";
import { heroConfig } from "@/features/home/config/hero";
export function EventsSection() {
  const event = heroConfig.event;
  return (
    <HomeSection id="home-events" tone="mist">
      <div className="tw:grid tw:items-center tw:gap-10 tw:md:grid-cols-2 tw:md:gap-16">
        <div>
          <HomeSectionHeading
            id="home-events"
            eyebrow="Upcoming Events"
            title={event.title}
          >
            {event.description}
          </HomeSectionHeading>
          <p className="tw:mb-7 tw:text-lg tw:leading-relaxed">
            Decorated cars, free candy, and activities for kids of all ages.
            Costumes welcome!
          </p>
          <div className="tw:flex tw:flex-wrap tw:gap-2">
            <HomeAction href={event.link}>Event Details</HomeAction>
            <HomeAction href="/calendar/" secondary>
              View Calendar
            </HomeAction>
          </div>
        </div>
        <HomePhoto src={event.image} alt={event.imageAlt} contain />
      </div>
    </HomeSection>
  );
}
