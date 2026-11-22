import { AboutCta } from "@/components/sections/AboutCta";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutFacts } from "@/components/sections/AboutFacts";
import { AboutFormats } from "@/components/sections/AboutFormats";
import { AboutIntro } from "@/components/sections/AboutIntro";

export default function AboutPage() {
  return (
    /* Секції по порядку з docs/about.md; відстань між ними — токен розкладки section. */
    <main className="flex flex-col gap-section pb-section">
      <AboutIntro />
      <AboutExperience />
      <AboutFormats />
      <AboutFacts />
      <AboutCta />
    </main>
  );
}
