import { ExperienceList } from "@/components/ExperienceList";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { ServiceList } from "@/components/ServiceList";
import { WorkGrid } from "@/components/WorkGrid";
import { sections } from "@/data/site";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Section {...sections.work}>
        <WorkGrid />
      </Section>
      <Section {...sections.service}>
        <ServiceList />
      </Section>
      <Section {...sections.experience}>
        <ExperienceList />
      </Section>
    </main>
  );
}
