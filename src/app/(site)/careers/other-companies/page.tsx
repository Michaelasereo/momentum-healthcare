import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-overrides";
import { Info } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { FilterGrid } from "@/components/FilterGrid";
import { ClosingCTA } from "@/components/sections";
import { getJobs } from "@/lib/content";
import { JobRow } from "../JobRow";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/careers/other-companies", {
  title: "Roles at other healthcare organisations",
  description: "Healthcare vacancies shared by Momentum Healthcare from partner employers.",
});
}

export default async function OtherRolesPage() {
  const jobs = (await getJobs()).filter((j) => !j.momentum);
  return (
    <>
      <PageIntro
        path="/careers/other-companies"
        eyebrow="Careers"
        title="Roles at other healthcare organisations"
        intro="Vacancies we share from partner employers across Nigeria."
        crumbs={[{ label: "Careers", href: "/careers" }, { label: "Other companies" }]}
      />
      <section className="section">
        <div className="container-site flex flex-col gap-8">
          <p className="flex gap-3 rounded-2xl bg-tint-yellow p-5 text-sm">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            Momentum Healthcare shares these roles but is not the employer or recruiter. Hiring decisions are made by the listed employer.
          </p>
          <FilterGrid
            tabs={["All", "Clinical", "Administration", "Pharmacy", "Technology"]}
            placeholder="Search by role or location"
            className="flex flex-col gap-4"
            items={jobs.map((j) => ({ key: j.slug, category: j.team, text: `${j.title} ${j.team} ${j.location} ${j.employer}`, node: <JobRow job={j} /> }))}
          />
        </div>
      </section>
      <ClosingCTA
        title="Want to list a vacancy?"
        intro="Healthcare employers can share roles with our network."
        primary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
