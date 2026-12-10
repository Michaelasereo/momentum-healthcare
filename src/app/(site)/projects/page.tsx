import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-overrides";
import { PageIntro } from "@/components/PageIntro";
import { ArticleCard } from "@/components/cards";
import { FilterGrid } from "@/components/FilterGrid";
import { ClosingCTA } from "@/components/sections";
import { getProjects, projectCard } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/projects", {
  title: "Projects",
  description: "Consulting, software, media, training and medical tourism projects delivered by Momentum Healthcare.",
});
}

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageIntro
        path="/projects"
        eyebrow="Projects"
        title="Work we have delivered"
        intro="A selection of consulting, software, media and training projects delivered for healthcare organisations."
        crumbs={[{ label: "Resources" }, { label: "Projects" }]}
      />
      <section className="section">
        <div className="container-site">
          <FilterGrid
            tabs={["All", "Consulting", "Software", "Implementation", "Training", "Media"]}
            placeholder="Search projects"
            items={projects.map((p) => ({
              key: p.slug,
              category: p.category,
              text: `${p.title} ${p.service} ${p.sector}`,
              node: <ArticleCard item={projectCard(p)} />,
            }))}
          />
        </div>
      </section>
      <ClosingCTA
        title="Have a similar project in mind?"
        intro="Tell us about it and we will put you in touch with the right team."
        primary={{ label: "Discuss a similar project", href: "/contact" }}
      />
    </>
  );
}
