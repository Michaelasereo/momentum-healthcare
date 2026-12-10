import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = {
  title: "Roles at other companies",
  description: "Momentum Healthcare shares these roles but is not the employer or recruiter. Hiring decisions are made by the listed employer.",
};

export default function OtherRolesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Careers"
        title="Roles at other healthcare organisations"
        intro="Momentum Healthcare shares these roles but is not the employer or recruiter. Hiring decisions are made by the listed employer."
        crumbs={[{ label: "Careers", href: "/careers" }, { label: "Other companies" }]}
      />
      <ComingNext section="Roles at other companies" />
    </>
  );
}
