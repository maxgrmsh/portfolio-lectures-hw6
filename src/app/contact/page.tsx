import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntro } from "@/components/sections/ContactIntro";

export default function ContactPage() {
  return (
    /* Секції по порядку з docs/contact.md; відстань між ними — токен розкладки section. */
    <main className="flex flex-col gap-section pb-section">
      <ContactIntro />
      <ContactChannels />
      <ContactFormSection />
    </main>
  );
}
