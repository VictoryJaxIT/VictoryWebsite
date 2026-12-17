/**
 * @edit-guide
 * Page composition for /holiday-worship-2026/. Keep service times aligned with the live holiday worship page.
 */
import { CallToAction } from "@/components/content/CallToAction";
import { ContentSection } from "@/components/content/ContentSection";
import { PageHeader } from "@/components/content/PageHeader";

const services = [
  {
    title: "Christmas Eve",
    time: "4 pm & 7 pm",
    description:
      "Celebrate the birth of Jesus through Scripture, song, and the good news of Christmas. Come early for familiar carols and close the evening with candlelight.",
  },
  {
    title: "Christmas Day",
    time: "9:15 am",
    description:
      "Gather for familiar carols and a joyful celebration of the birth of our Savior as we rejoice in the good news of God's love made flesh.",
  },
  {
    title: "New Year's Eve",
    time: "5 pm",
    description:
      "Welcome the new year with worship as we give thanks for God's faithfulness and look ahead with hope in his promises.",
  },
] as const;

export function HolidayWorship2026Page() {
  return (
    <main id="content" className="reference-page route-holiday-worship-2026">
      <PageHeader title="Holiday Worship 2026" />
      <ContentSection boxed>
        <p className="preschool-eyebrow">Discover God made flesh</p>
        <h2>Worship with us this Christmas.</h2>
        <p>
          Celebrate the birth of our Savior, Jesus Christ, with us this
          Christmas season. Join us for worship on Christmas Eve, Christmas Day,
          and New Year&apos;s Eve as we gather to hear the good news of
          God&apos;s love made flesh.
        </p>
        <div className="preschool-grid preschool-grid--3">
          {services.map((service) => (
            <article className="preschool-card" key={service.title}>
              <div className="preschool-card-body">
                <p className="preschool-member-role">{service.title}</p>
                <h3>{service.time}</h3>
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </div>
        <CallToAction href="/contact/">Contact Us</CallToAction>
      </ContentSection>
    </main>
  );
}
