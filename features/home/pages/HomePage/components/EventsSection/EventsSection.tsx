/** @edit-guide Featured event reuses heroConfig.event so both homepage placements stay synchronized. */
import { HomeSection } from "../HomeSection";
import { HomeSectionHeading } from "../HomeSectionHeading";
import { HomePhoto } from "../HomePhoto";
import { HomeActionGroup } from "../HomeActionGroup";
import { heroConfig } from "@/features/home/config/hero";
export function EventsSection() {
  const event = heroConfig.event;
  return (
    <HomeSection id="home-events" tone="mist">
      <div className="tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-16">
        <div>
          <HomeSectionHeading
            id="home-events"
            eyebrow="Upcoming Events"
            title={event.title}
          >
            {event.description}
          </HomeSectionHeading>
          <p className="tw:mb-4 tw:text-lg tw:leading-relaxed">
            Decorated cars, free candy, and activities for kids of all ages.
            Costumes welcome!
          </p>
          <HomeActionGroup
            primary={{ href: event.link, label: "Event Details" }}
            secondary={[{ href: "/calendar/", label: "View Calendar" }]}
          />
        </div>
        <HomePhoto src={event.image} alt={event.imageAlt} contain />
      </div>
    </HomeSection>
  );
}
