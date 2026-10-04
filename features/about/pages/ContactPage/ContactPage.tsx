/** @edit-guide /contact/ composition. Dedicated contact/map and staff sections own their folders; public staff details live in config/contacts.ts. */
import { PageHero } from "@/components/content/PageHero";
import { pageHeroes } from "@/config/pageHeroes";
import { ContactOverview } from "./components/ContactOverview";
import { StaffContacts } from "./components/StaffContacts";
export function ContactPage() {
  return (
    <main id="content">
      <PageHero title="Contact Us" image={pageHeroes["/contact/"].image} />
      <ContactOverview />
      <StaffContacts />
    </main>
  );
}
