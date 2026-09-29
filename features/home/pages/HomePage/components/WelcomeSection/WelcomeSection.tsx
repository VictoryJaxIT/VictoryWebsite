/** @edit-guide Single consolidated welcome section. Worship times are shared with the hero; keep contact and ministry facts faithful to the captured homepage. */
import { HomeSection } from "../HomeSection";
import { HomeSectionHeading } from "../HomeSectionHeading";
import { HomePhoto } from "../HomePhoto";
import { HomeAction } from "../HomeAction";
import { heroConfig } from "@/features/home/config/hero";
export function WelcomeSection() {
  return (
    <HomeSection id="welcome">
      <div className="tw:grid tw:items-center tw:gap-10 tw:md:grid-cols-2 tw:md:gap-16">
        <div>
          <HomeSectionHeading
            id="welcome"
            eyebrow="Welcome to Victory"
            title="We're so glad you're here!"
          >
            Victory exists to win souls for Christ and coach Christians for
            life. We gather for weekly worship, dive deeply into Scripture, and
            build lasting relationships.
          </HomeSectionHeading>
          <p className="tw:mb-2 tw:text-xl tw:font-semibold tw:text-victory-blue">
            Sunday worship &middot; {heroConfig.worship.times.join(" & ")}
          </p>
          <p className="tw:mb-7 tw:text-base">{heroConfig.worship.classes}</p>
          <div className="tw:flex tw:flex-wrap tw:gap-2">
            <HomeAction href={heroConfig.welcome.link}>
              Plan Your Visit
            </HomeAction>
            <HomeAction href="/about/" secondary>
              About Victory
            </HomeAction>
          </div>
        </div>
        <HomePhoto
          src="/assets/victory/1fa01f313e48-signal-2025-04-29-143010-1024x768.jpeg"
          alt="Victory church members and families volunteering together"
        />
      </div>
    </HomeSection>
  );
}
