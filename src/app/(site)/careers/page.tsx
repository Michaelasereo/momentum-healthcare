import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join a team working to improve healthcare operations, services and technology.",
};

export default function CareersPage() {
  return (
    <>
      <PageIntro
        eyebrow="Open roles"
        title="Current vacancies"
        intro="Join a team working to improve healthcare operations, services and technology."
        crumbs={[{ label: "Careers" }]}
      />
      <ComingNext section="Careers" />
    </>
  );
}
