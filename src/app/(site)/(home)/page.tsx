import { cacheLife } from "next/cache";
import {
  about,
  community,
  contact,
  credentials,
  experience,
  projectsSection,
  spans,
  skills,
} from "@/content/profile";
import { nowYM } from "@/lib/time";
import { Hero } from "@/components/hero/hero";
import { Section } from "@/components/ui/section";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects/projects";
import { Community } from "@/components/sections/community";
import { Skills } from "@/components/sections/skills";
import { Credentials } from "@/components/sections/credentials";
import { Contact } from "@/components/sections/contact";

const span = (id: string) => spans.find((s) => s.id === id)!;

/** "Now" for the timeline: cached, refreshed daily, so the page stays static. */
async function currentMonth() {
  "use cache";
  cacheLife("days");
  return nowYM();
}

export default async function Home() {
  const now = await currentMonth();
  return (
    <>
      <Hero />
      <Section span={span("about")} heading={about.heading}>
        <About />
      </Section>
      <Section span={span("experience")} heading={experience.heading}>
        <Experience now={now} />
      </Section>
      <Section span={span("skills")} heading={skills.heading}>
        <Skills />
      </Section>
      <Section span={span("work")} heading={projectsSection.heading}>
        <Projects />
      </Section>
      <Section span={span("credentials")} heading={credentials.heading}>
        <Credentials />
      </Section>
      <Section span={span("community")} heading={community.heading}>
        <Community />
      </Section>
      <Section
        span={span("contact")}
        heading={contact.headline}
        lead={<p className="trace-label -mt-4 mb-8 text-muted md:-mt-6">{contact.statusLine}</p>}
      >
        <Contact />
      </Section>
    </>
  );
}
