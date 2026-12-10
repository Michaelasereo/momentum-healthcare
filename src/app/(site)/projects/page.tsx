import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = {
  title: "Projects",
  description: "A selection of consulting, software and media projects delivered for healthcare organisations.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Projects"
        title="Work we have delivered"
        intro="A selection of consulting, software and media projects delivered for healthcare organisations."
        crumbs={[{ label: "Resources" }, { label: "Projects" }]}
      />
      <ComingNext section="Projects" />
    </>
  );
}
