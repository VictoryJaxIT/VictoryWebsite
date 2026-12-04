/** @edit-guide /preschool/vpk/ program page. Copy lives in docs/preschool/source-content.md; shared facts live in ../../config/program.ts. */
import type { ReactNode } from "react";
import { CallToAction } from "@/components/content/CallToAction";
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolActions } from "../../components/PreschoolActions";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { PreschoolSplit } from "../../components/PreschoolSplit";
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

export function PreschoolVpkPage() {
  return (
    <PreschoolPage
      title="VPK for 4-Year-Olds"
      eyebrow="Florida Voluntary Pre-Kindergarten"
      intro="Victory Preschool is a certified VPK Provider."
      image={images.programVpk}
    >
      <PreschoolSection id="preschool-vpk-overview">
        <p className="preschool-highlight">WE ACCEPT THE STATE VPK VOUCHER!</p>
        <PreschoolSplit
          image={images.vpk}
          alt="VPK students exploring the garden at Victory Preschool"
        >
          <h2>What is VPK?</h2>
          <p>
            VPK stands for Voluntary Pre-Kindergarten, a program run by the
            state of Florida. Through this program, all four-year-old children
            in Florida have the privilege of attending 540 hours of preschool
            within a school year for FREE. The state of Florida reimburses the
            VPK provider for each student for the year. Only preschools that are
            qualified and certified are allowed to offer VPK. Victory Preschool
            is a certified VPK Provider.
          </p>
        </PreschoolSplit>

        <div className="preschool-faq-grid">
          <Faq question="Who is eligible for VPK?">
            <p>
              Children who turn four years old on or before September 1st are
              eligible. If a child turns four after September 1st, they wait
              until the following school year. To enroll, parents provide the
              child’s birth certificate and proof of residency to the Early
              Learning Coalition of Duval County. The ELC issues a Certificate
              of Eligibility, submitted with enrollment forms.
            </p>
          </Faq>

          <Faq question="Why choose Victory Preschool?" wide>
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
              <SiteLink href="/preschool/team/" className="preschool-text-link">
                Meet our VPK teachers on the Preschool Team page.
              </SiteLink>
            </p>
          </Faq>
        </div>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-vpk-learning"
        tone="gray"
        eyebrow="Kindergarten Readiness"
        title="Ready for what comes next."
        intro="Victory uses the WEE Learn curriculum as a plan for teaching children."
      >
        <div className="preschool-faq-grid">
          <Faq question="Why is VPK important?">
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
          </Faq>

          <Faq question="What will my child learn?" wide>
            <ul>
              {learningGoals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </Faq>
        </div>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-vpk-day"
        eyebrow="Daily Schedule"
        title="A typical VPK class day."
        intro={preschool.schoolHours}
      >
        <div className="preschool-faq-grid">
          <Faq question="Costs">
            <p>
              VPK education is FREE. By Florida law, VPK is provided without
              tuition or fees. A $20.00 late fee applies if a child is picked up
              later than 15 minutes after school closing, unless enrolled in
              extended day.
            </p>
          </Faq>

          <Faq question="Student-teacher ratio">
            <p>
              Up to 1:10 in one classroom, with a lead VPK teacher and an
              assistant.
            </p>
          </Faq>

          <Faq question="Daily schedule" wide>
            <ul className="preschool-schedule">
              {schedule.map(([time, activity]) => (
                <li key={time}>
                  <span>{time}</span>
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </Faq>
        </div>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-vpk-care"
        tone="gray"
        eyebrow="Care Beyond the Classroom"
        title="Extended care and everyday details."
        intro={preschool.extendedCare}
      >
        <div className="preschool-faq-grid">
          <Faq question="Before/after care">
            <p>
              Yes. Morning session (7–9 a.m.) and/or afternoon session (12:15–6
              p.m.) in addition to preschool hours. Contact the center for
              current rates.
            </p>
          </Faq>

          <Faq question="Summer program">
            <p>
              Victory intends to run a summer program for current and upcoming
              students, subject to staff and enrollment. VPK vouchers are not
              accepted for summer. Rates published each spring.
            </p>
          </Faq>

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
