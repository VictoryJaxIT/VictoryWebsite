/** @edit-guide /preschool/vpk/ program page. Copy lives in docs/preschool/source-content.md; shared facts live in ../../config/program.ts. */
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
  ["9:00–9:15", "Circle Time"],
  ["9:15–9:45", "Outdoor Play"],
  ["9:45–10:00", "Bathroom/Snack"],
  ["10:00–10:20", "Language Arts/Social Studies Experience"],
  ["10:20–10:40", "Literacy"],
  ["10:40–11:15", "Creative Art/Free Play"],
  ["11:15–11:35", "Math/Science"],
  ["11:35–11:50", "Music/Movement"],
  ["11:50–12:15", "Chapel/Show-n-tell/Stories, Finger Plays"],
] as const;

const learningGoals = [
  "Identify all letters of the alphabet (upper and lower case) and introduce their sounds.",
  "Sequence several events in a story and retell simple facts after listening to stories.",
  "Read written first name and practice writing name.",
  "Participate in group reading and writing experiences.",
  "Recognize shapes/colors and compare objects and quantities.",
  "Count from 1–50, rational count and name numerals.",
  "Develop language and listening skills.",
  "Engage in activities to develop large and fine motor skills.",
  "Share and cooperate with classmates.",
  "Sit quietly and attentively in group time.",
  "Know God’s promises to them in Jesus Christ their Savior.",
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

export function PreschoolVpkPage() {
  return (
    <main id="content">
      <PageHero
        title="VPK for 4-Year-Olds"
        image={pageHeroes["/preschool/vpk/"].image}
      />
      <PreschoolSubnav />

      <SectionFrame id="preschool-vpk-overview">
        <div className="tw:mb-8 tw:rounded-[28px] tw:bg-victory-gold tw:px-6 tw:py-5 tw:text-center tw:md:px-8">
          <p className="tw:mb-0 tw:font-label tw:text-lg tw:font-bold tw:tracking-[0.08em] tw:text-victory-ink tw:uppercase">
            WE ACCEPT THE STATE VPK VOUCHER!
          </p>
        </div>

        <div className="tw:grid tw:items-center tw:gap-8 tw:md:grid-cols-2 tw:md:gap-12">
          <SectionHeading
            id="preschool-vpk-overview"
            eyebrow="Florida Voluntary Pre-Kindergarten"
            title="VPK for 4-Year-Olds"
          >
            Victory Preschool is a certified VPK Provider.
          </SectionHeading>
          <div className="tw:overflow-hidden tw:rounded-[28px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.vpk}
              alt="VPK students exploring the garden at Victory Preschool"
              className="tw:h-full tw:w-full tw:object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="tw:mt-10 tw:grid tw:gap-x-10 tw:gap-y-8 tw:md:grid-cols-2">
          <QaItem question="What is VPK?">
            <p>
              VPK stands for Voluntary Pre-Kindergarten, a program run by the
              state of Florida. Through this program, all four-year-old children
              in Florida have the privilege of attending 540 hours of preschool
              within a school year for FREE. The state of Florida reimburses the
              VPK provider for each student for the year. Only preschools that
              are qualified and certified are allowed to offer VPK. Victory
              Preschool is a certified VPK Provider.
            </p>
          </QaItem>

          <QaItem question="Who is eligible for VPK?">
            <p>
              Children who turn four years old on or before September 1st are
              eligible. If a child turns four after September 1st, they wait
              until the following school year. To enroll, parents provide the
              child’s birth certificate and proof of residency to the Early
              Learning Coalition of Duval County. The ELC issues a Certificate
              of Eligibility, submitted with enrollment forms.
            </p>
          </QaItem>

          <QaItem question="Why choose Victory Preschool?" wide>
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
                Meet our VPK teachers on the Preschool Team page.
              </SiteLink>
            </p>
          </QaItem>
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-vpk-learning" tone="mist">
        <SectionHeading
          id="preschool-vpk-learning"
          eyebrow="Kindergarten Readiness"
          title="Ready for what comes next."
        >
          Victory uses the WEE Learn curriculum as a plan for teaching children.
        </SectionHeading>
        <div className="tw:grid tw:gap-x-10 tw:gap-y-8 tw:md:grid-cols-2">
          <QaItem question="Why is VPK important?">
            <p>
              VPK gives children a head start and prepares them for
              kindergarten: language, math, literacy, social/emotional, and
              gross/fine motor skills. Students learn to sit quietly, listen,
              share, be respectful, transition, and follow directions.
              Creativity and independent/cooperative play foster mental growth.
              Some parents think their child “knows all that stuff already,” but
              children may still need practice sharing, listening, and following
              a teacher’s directions. VPK builds well-rounded children prepared
              for the next level.
            </p>
          </QaItem>

          <QaItem question="What will my child learn?" wide>
            <ul className="tw:grid tw:list-disc tw:gap-x-8 tw:gap-y-1 tw:pl-5 tw:sm:grid-cols-2">
              {learningGoals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </QaItem>
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-vpk-day">
        <SectionHeading
          id="preschool-vpk-day"
          eyebrow="Daily Schedule"
          title="A typical VPK class day."
        >
          {preschool.schoolHours}
        </SectionHeading>
        <div className="tw:grid tw:gap-x-10 tw:gap-y-8 tw:md:grid-cols-2">
          <QaItem question="Costs">
            <p>
              VPK education is FREE. By Florida law, VPK is provided without
              tuition or fees. A $20.00 late fee applies if a child is picked up
              later than 15 minutes after school closing, unless enrolled in
              extended day.
            </p>
          </QaItem>

          <QaItem question="Student-teacher ratio">
            <p>
              Up to 1:10 in one classroom, with a lead VPK teacher and an
              assistant.
            </p>
          </QaItem>

          <QaItem question="Daily schedule" wide>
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
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-vpk-care" tone="mist">
        <SectionHeading
          id="preschool-vpk-care"
          eyebrow="Care Beyond the Classroom"
          title="Extended care and everyday details."
        >
          {preschool.extendedCare}
        </SectionHeading>
        <div className="tw:grid tw:gap-x-10 tw:gap-y-8 tw:md:grid-cols-2">
          <QaItem question="Before/after care">
            <p>
              Yes. Morning session (7–9 a.m.) and/or afternoon session (12:15–6
              p.m.) in addition to preschool hours. Contact the center for
              current rates.
            </p>
          </QaItem>

          <QaItem question="Summer program">
            <p>
              Victory intends to run a summer program for current and upcoming
              students, subject to staff and enrollment. VPK vouchers are not
              accepted for summer. Rates published each spring.
            </p>
          </QaItem>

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
