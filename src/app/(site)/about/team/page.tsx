import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-overrides";
import { PageIntro } from "@/components/PageIntro";
import { ImagePlaceholder, SectionHeading } from "@/components/ui";
import { ClosingCTA } from "@/components/sections";

const intro =
  "Behind every meaningful solution is a team of people committed to making it happen. Our team brings together different professional backgrounds, skills and areas of expertise, united by a shared interest in healthcare development and innovation.";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/about/team", { title: "Our Team", description: intro });
}

// Placeholder team until Momentum supplies names, roles, headshots and LinkedIn links (CMS-managed later).
const team = Array.from({ length: 8 }, () => ({ name: "Full name", role: "Job title or department", linkedin: "" }));

export default function TeamPage() {
  return (
    <>
      <PageIntro
        path="/about/team"
        eyebrow="Our team"
        title="The People Behind Momentum"
        intro={intro}
        crumbs={[{ label: "About Us", href: "/about" }, { label: "Our Team" }]}
      />

      <section className="section">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading
            eyebrow="Team"
            title="Meet the team"
            intro="From healthcare consulting and digital technology to media, business development and professional training, our people contribute different perspectives and capabilities."
          />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {team.map((m, i) => (
              <li key={i} className="flex flex-col gap-3">
                <ImagePlaceholder label="Headshot" className="aspect-[4/5] w-full" />
                <div>
                  <p className="font-semibold">{m.name}</p>
                  <p className="text-sm text-muted">{m.role}</p>
                </div>
                <span className="text-sm font-medium text-brand-blue">LinkedIn</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-brand-blue text-white">
        <div className="container-site flex max-w-[900px] flex-col gap-4">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-white/80">Our belief</p>
          <p className="text-[26px] font-semibold leading-snug md:text-[36px]">
            Collaboration, knowledge and the right people are essential to delivering valuable solutions and building
            lasting relationships.
          </p>
        </div>
      </section>

      <ClosingCTA
        title="Work With Us"
        intro="If you are passionate about healthcare, technology, innovation or making a difference within the industry, we welcome your interest in joining our growing team."
        primary={{ label: "Explore Career Opportunities", href: "/careers" }}
        secondary={{ label: "Get in touch", href: "/contact" }}
      />
    </>
  );
}
