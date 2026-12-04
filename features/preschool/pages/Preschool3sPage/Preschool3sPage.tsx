/** @edit-guide /preschool/3s/ program page. Copy lives in docs/preschool/source-content.md; shared facts live in ../../config/program.ts. */
import type { ReactNode } from "react";
import { CallToAction } from "@/components/content/CallToAction";
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolActions } from "../../components/PreschoolActions";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { PreschoolSplit } from "../../components/PreschoolSplit";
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

function Faq({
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
      className={`preschool-faq ${wide ? "preschool-faq--wide" : ""}`.trim()}
    >
      <h3>{question}</h3>
      {children}
    </div>
  );
}

export function Preschool3sPage() {
  return (
    <PreschoolPage
      title="Preschool for 2s & 3s"
      eyebrow="2K & 3K"
      intro={preschool.tagline}
      image={images.program3s}
    >
      <PreschoolSection id="preschool-3s-overview">
        <PreschoolSplit
          image={images.science}
          alt="Children exploring a hands-on activity at Victory Preschool"
        >
          <h2>Why choose Victory Preschool?</h2>
          <p>
            Victory is a place where you will find genuine love for children.
            The staff is passionate about caring for and educating children and
            bring years of experience in early childhood education. They will
            not only model excellent morals for your child but will also share
            the love of Christ! Our goal is to provide an environment that is
            nurturing, safe, exciting, and developmentally stimulating. We
            desire for all children to be VICTORYous!
          </p>
          <p>
            <SiteLink href="/preschool/team/" className="preschool-text-link">
              Meet the teachers who make Victory feel like family.
            </SiteLink>
          </p>
        </PreschoolSplit>

        <div className="preschool-faq-grid">
          <Faq question="Who is eligible for the 2K/3K program?">
            <p>
              Children who turn three years old on or before September 1st and
              are fully toilet-trained are eligible to attend Victory
              Preschool’s 3K program. 3-year-olds who are not yet toilet-trained
              or 2-year-olds who turn 3 by December 31 are eligible for our
              mixed-age 2/3K classroom.
            </p>
          </Faq>

          <Faq question="Why send my 2- or 3-year-old to preschool?" wide>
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
          </Faq>
        </div>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-3s-day"
        tone="gray"
        eyebrow="Daily Schedule"
        title="A typical preschool morning."
        intro={preschool.schoolHours}
      >
        <div className="preschool-faq-grid">
          <Faq question="Daily schedule">
            <ul className="preschool-schedule">
              {schedule.map(([time, activity]) => (
                <li key={time}>
                  <span>{time}</span>
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </Faq>

          <Faq question="Student-teacher ratio">
            <p>
              Victory will strive for a 1:6 ratio in the 2- and 3-year-old
              preschool classrooms.
            </p>
          </Faq>
        </div>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-3s-costs"
        eyebrow="Tuition & Care"
        title="Flexible schedules, clear costs."
        intro="Victory Preschool offers flexible part-time and full-time schedules."
      >
        <div className="preschool-faq-grid">
          <Faq question="Costs">
            <p>Costs vary based on flexible scheduling options:</p>
            <ul>
              {costOptions.map((option) => (
                <li key={option}>{option}</li>
              ))}
            </ul>
            <p>
              See the{" "}
              <SiteLink
                href="/preschool/tuition/"
                className="preschool-text-link"
              >
                Tuition Rates page
              </SiteLink>
              .
            </p>
          </Faq>

          <Faq question="Before/after care">
            <p>
              Yes. Victory Preschool offers extended day options. For the school
              year, students may be enrolled in the morning session (7:00–9:00
              a.m.) and/or the afternoon session (12:15–6:00 p.m.), in addition
              to preschool hours. Contact the center for extended day
              information and current rates.
            </p>
          </Faq>

          <Faq question="Summer program" wide>
            <p>
              Yes. Victory Preschool intends to run a summer program for
              students of both the current year and upcoming school year,
              subject to staff availability and student enrollment. VPK vouchers
              will not be accepted for the summer program. Tuition rates will be
              published each spring.
            </p>
          </Faq>
        </div>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-3s-care"
        tone="gray"
        eyebrow="Everyday Care"
        title="Discipline, snacks, and a warm community."
      >
        <div className="preschool-faq-grid">
          <Faq question="Discipline">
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
          </Faq>

          <Faq question="Snacks and lunch">
            <p>
              No. Many children are allergic to certain types of foods or drink.
              As many children tend to be particular concerning the foods they
              will eat, we believe it is best for parents to provide snacks
              and/or lunch. However, if food or drink is ever forgotten, we have
              extras on hand. Victory Preschool will provide a special treat for
              every child’s birthday if families are unable to do so. All food
              will be prepackaged and nut free.
            </p>
          </Faq>
        </div>

        <PreschoolActions>
          <CallToAction href="/preschool/tour/">Request a Tour</CallToAction>
          <CallToAction href="/preschool/tuition/">Tuition Rates</CallToAction>
        </PreschoolActions>
      </PreschoolSection>
    </PreschoolPage>
  );
}
