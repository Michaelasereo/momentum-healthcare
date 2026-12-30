import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-overrides";
import { Check } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { FilterGrid } from "@/components/FilterGrid";
import { ApplicationForm } from "@/components/ResourceForms";
import { ClosingCTA } from "@/components/sections";
import { SectionHeading } from "@/components/ui";
import { getJobs } from "@/lib/content";
import { JobRow } from "./JobRow";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/careers", {
  title: "Careers",
  description: "Open roles at Momentum Healthcare in consulting, digital health, health digital marketing and Momentum Academy.",
});
}

export default async function CareersPage() {
  const jobs = (await getJobs()).filter((j) => j.momentum);
  return (
    <>
      <PageIntro
        path="/careers"
        eyebrow="Open roles"
        title="Current vacancies"
        intro="Join a team working to improve healthcare operations, services and technology."
        crumbs={[{ label: "Careers" }]}
      />
      <section className="section">
        <div className="container-site">
          <FilterGrid
            tabs={["All teams", "Consulting", "Digital Health", "Digital Marketing", "Academy"]}
            placeholder="Search roles"
            className="flex flex-col gap-4"
            items={jobs.map((j) => ({ key: j.slug, category: j.team, text: `${j.title} ${j.team} ${j.location}`, node: <JobRow job={j} /> }))}
          />
        </div>
      </section>

      <section className="section bg-surface" id="talent-pool">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="No role for you yet?"
              title="Join our talent pool"
              intro="Submit your CV for free and we will contact you when a suitable role opens. You will receive an acknowledgement email."
            />
            <ul className="flex flex-col gap-2.5">
              {["Free to submit", "Kept securely with restricted access", "Retained for 12 months, then deleted"].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="mt-1 size-4 shrink-0 text-brand-green" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-6 md:p-8">
            <h3 className="mb-6 text-xl font-semibold">Submit your CV</h3>
            <ApplicationForm areas={["Consulting", "Digital Health", "Digital Marketing", "Momentum Academy", "Medical Tourism", "Other"]} />
          </div>
        </div>
      </section>

      <ClosingCTA
        title="Looking for roles at other healthcare organisations?"
        intro="Browse vacancies we share from partner employers."
        primary={{ label: "Browse other company roles", href: "/careers/other-companies" }}
      />
    </>
  );
}
