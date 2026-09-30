/** @edit-guide Next Steps ServiceSection: visitor copy, actions and Tailwind layout. Preserve the original NS* anchors and external quiz destination. */
import { NextStepSection } from "../NextStepSection";
export function ServiceSection() {
  return (
    <NextStepSection
      id="NSServiceAndGiving"
      eyebrow="Sharing God's love"
      title="Service and Giving"
      reverse
      image="/assets/victory/1fa01f313e48-signal-2025-04-29-143010-1024x768.jpeg"
      alt="Victory volunteers serving together"
      primary={{ href: "/calendar/", label: "Explore Service Opportunities" }}
      secondary={[
        {
          href: "https://wels.net/wp-content/uploads/sgt/sgdt-1.html",
          label: "Take the Service Quiz",
        },
      ]}
    >
      <p>
        There are many ways to serve at Victory. Good stewardship includes our
        possessions, our time, and the unique abilities God has given us.
      </p>
      <p>
        As Paul writes in 1 Corinthians 12, we each have a part to play in the
        body of believers. Not sure where to begin? The service quiz can help
        you explore how to use your gifts.
      </p>
    </NextStepSection>
  );
}
