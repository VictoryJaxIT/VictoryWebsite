/** @edit-guide /preschool/3s/ program page. Copy lives in docs/preschool/source-content.md; shared facts live in ../../config/program.ts. */
import type { ReactNode } from "react";
import { PageHero } from "@/components/content/PageHero";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
import { SiteLink } from "@/components/navigation/SiteLink";
import { pageHeroes } from "@/config/pageHeroes";
import { PreschoolSubnav } from "../../components/PreschoolSubnav";
import { images, preschool } from "../../config/program";

const schedule = [
  ["9:00–9:15", "Circle Time welcome & book"],
  ["9:15–9:30", "Music & Movement"],
  ["9:30–10:00", "Outdoor Play"],
  ["10:00–10:15", "Bathroom/Snack"],
  ["10:15–10:30", "Key Experience activity"],
  ["10:30–11:30", "Planning Time/Free Play/Cleanup/Review"],
  ["11:15–11:30", "Bible Time"],
  ["11:30–11:50", "Literacy Activity"],
  ["11:50–12:15", "Chapel/Closing Time book"],
] as const;

const costOptions = [
  "Full- or part-time with extended care (7:00 a.m.–6:00 p.m.)",
  "Full- or part-time with morning OR afternoon care (7:00 a.m.–12:30 p.m. OR 9:00 a.m.–4:00 p.m.)",
  "Full- or part-time, preschool morning only (9:00 a.m.–12:30 p.m.)",
] as const;

function QaItem({
  question,
  wide = false,
  children,
}: {
  question: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={
        "tw:border-t tw:border-[#dbe6f5] tw:pt-5" +
        (wide ? " tw:md:col-span-2" : "")
      }
    >
      <h3 className="tw:mb-3 tw:font-heading tw:text-2xl tw:leading-snug tw:text-victory-ink">
        {question}
      </h3>
      <div className="tw:leading-relaxed">{children}</div>
    </div>
  );
}

export function Preschool3sPage() {
  return (
    <main id="content">
      <PageHero
        title="Preschool for 2s & 3s (2K & 3K)"
        image={pageHeroes["/preschool/3s/"].image}
      />
      <PreschoolSubnav />

      <SectionFrame id="preschool-3s-overview">
        <div className="tw:grid tw:items-center tw:gap-8 tw:md:grid-cols-2 tw:md:gap-12">
          <SectionHeading
            id="preschool-3s-overview"
            eyebrow="2K & 3K"
            title="Preschool for 2s & 3s"
          >
            {preschool.tagline}
          </SectionHeading>
          <div className="tw:overflow-hidden tw:rounded-[28px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.science}
              alt="Children exploring a hands-on activity at Victory Preschool"
              className="tw:h-full tw:w-full tw:object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="tw:mt-10 tw:grid tw:gap-x-10 tw:gap-y-8 tw:md:grid-cols-2">
          <QaItem question="Why choose Victory Preschool?">
            <p>
              Victory is a place where you will find genuine love for children.
              The staff is passionate about caring for and educating children
              and bring years of experience in early childhood education. They
              will not only model excellent morals for your child but will also
              share the love of Christ! Our goal is to provide an environment
              that is nurturing, safe, exciting, and developmentally
              stimulating. We desire for all children to be VICTORYous!
            </p>
            <p>
              <SiteLink
                href="/preschool/team/"
                className="tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4"
              >
                Meet the teachers who make Victory feel like family.
              </SiteLink>
            </p>
          </QaItem>

          <QaItem question="Who is eligible for the 2K/3K program?">
            <p>
              Children who turn three years old on or before September 1st and
              are fully toilet-trained are eligible to attend Victory
              Preschool’s 3K program. 3-year-olds who are not yet toilet-trained
              or 2-year-olds who turn 3 by December 31 are eligible for our
              mixed-age 2/3K classroom.
            </p>
          </QaItem>

          <QaItem question="Why send my 2- or 3-year-old to preschool?" wide>
            <p>
              Time with family is precious for little ones. We know that parents
              are the first and most important teachers in a child’s life!
              Victory Preschool exists to assist parents in building a
              foundation for young children using a whole child developmental
              approach: socially, emotionally, physically, academically, and
              spiritually. Your child will be cared for by loving teachers who
              support his/her development with age-appropriate, hands-on
              activities. Our guided approach to learning allows for both child-
              and teacher-directed learning through play, as well as a daily
              routine that develops a child’s focus, self-control, and
              independence. Finally, your child will learn God’s incredible
              message of salvation through Jesus, which is the foundation of our
              entire program.
            </p>
          </QaItem>
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-3s-day" tone="mist">
        <SectionHeading
          id="preschool-3s-day"
          eyebrow="Daily Schedule"
          title="A typical preschool morning."
        >
          {preschool.schoolHours}
        </SectionHeading>
        <div className="tw:grid tw:gap-x-10 tw:gap-y-8 tw:md:grid-cols-2">
          <QaItem question="Daily schedule">
            <ul className="tw:mb-0 tw:list-none tw:space-y-1 tw:p-0">
              {schedule.map(([time, activity]) => (
                <li
                  key={time}
                  className="tw:grid tw:gap-x-3 tw:sm:grid-cols-[6.5rem_1fr]"
                >
                  <span className="tw:font-label tw:text-sm tw:font-semibold tw:text-victory-blue">
                    {time}
                  </span>
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </QaItem>

          <QaItem question="Student-teacher ratio">
            <p>
              Victory will strive for a 1:6 ratio in the 2- and 3-year-old
              preschool classrooms.
            </p>
          </QaItem>
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-3s-costs">
        <SectionHeading
          id="preschool-3s-costs"
          eyebrow="Tuition & Care"
          title="Flexible schedules, clear costs."
        >
          Victory Preschool offers flexible part-time and full-time schedules.
        </SectionHeading>
        <div className="tw:grid tw:gap-x-10 tw:gap-y-8 tw:md:grid-cols-2">
          <QaItem question="Costs">
            <p>Costs vary based on flexible scheduling options:</p>
            <ul className="tw:list-disc tw:space-y-1 tw:pl-5">
              {costOptions.map((option) => (
                <li key={option}>{option}</li>
              ))}
            </ul>
            <p>
              See the{" "}
              <SiteLink
                href="/preschool/tuition/"
                className="tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4"
              >
                Tuition Rates page
              </SiteLink>
              .
            </p>
          </QaItem>

          <QaItem question="Before/after care">
            <p>
              Yes. Victory Preschool offers extended day options. For the school
              year, students may be enrolled in the morning session (7:00–9:00
              a.m.) and/or the afternoon session (12:15–6:00 p.m.), in addition
              to preschool hours. Contact the center for extended day
              information and current rates.
            </p>
          </QaItem>

          <QaItem question="Summer program" wide>
            <p>
              Yes. Victory Preschool intends to run a summer program for
              students of both the current year and upcoming school year,
              subject to staff availability and student enrollment. VPK vouchers
              will not be accepted for the summer program. Tuition rates will be
              published each spring.
            </p>
          </QaItem>
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-3s-care" tone="mist">
        <SectionHeading
          id="preschool-3s-care"
          eyebrow="Everyday Care"
          title="Discipline, snacks, and a warm community."
        />
        <div className="tw:grid tw:gap-x-10 tw:gap-y-8 tw:md:grid-cols-2">
          <QaItem question="Discipline">
            <p>
              Discipline is a very important part of preschool. As most children
              are moving away from their infant and toddler years, discipline is
              key in training them for their elementary years. It is our goal to
              help your child learn self-control as well as Christian attitudes
              and behaviors. Teachers will deal with each child in accordance
              with Christian love. No teacher will ever use physical discipline
              with a child. Instead, other means are employed to shape the
              behavior of the children. Most frequently, redirection and
              shifting of attention are used. Students are also given positive,
              yet firm, verbal encouragements to change disruptive or
              inappropriate behavior. If disobedient behavior persists, a
              “time-out” approach is used. The teacher will notify the parents
              of consistent behavioral problems.
            </p>
          </QaItem>

          <QaItem question="Snacks and lunch">
            <p>
              No. Many children are allergic to certain types of foods or drink.
              As many children tend to be particular concerning the foods they
              will eat, we believe it is best for parents to provide snacks
              and/or lunch. However, if food or drink is ever forgotten, we have
              extras on hand. Victory Preschool will provide a special treat for
              every child’s birthday if families are unable to do so. All food
              will be prepackaged and nut free.
            </p>
          </QaItem>
        </div>

        <div className="tw:mt-10 tw:rounded-[28px] tw:bg-white tw:p-6 tw:md:p-8">
          <h2 className="tw:mb-4 tw:font-heading tw:text-3xl tw:leading-tight tw:text-victory-ink">
            Contact us to set up a visit to our campus!
          </h2>
          <ActionGroup
            primary={{ href: "/preschool/tour/", label: "Request a Tour" }}
            secondary={[
              { href: "/preschool/tuition/", label: "Tuition Rates" },
            ]}
          />
        </div>
      </SectionFrame>
    </main>
  );
}
