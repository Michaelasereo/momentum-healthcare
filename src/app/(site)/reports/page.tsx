import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-overrides";
import { PageIntro } from "@/components/PageIntro";
import { FilterGrid } from "@/components/FilterGrid";
import { NewsletterBand } from "@/components/NewsletterBand";
import { getReports } from "@/lib/content";
import { ReportCard } from "./ReportCard";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/reports", {
  title: "Reports",
  description: "Free industry reports, guides, research briefs and product brochures from Momentum Healthcare.",
});
}

export default async function ReportsPage() {
  const reports = await getReports();
  return (
    <>
      <PageIntro
        path="/reports"
        eyebrow="Reports"
        title="Reports and guides"
        intro="Industry reports, research briefs, practical guides and product brochures for healthcare organisations."
        crumbs={[{ label: "Resources" }, { label: "Reports" }]}
      />
      <section className="section">
        <div className="container-site">
          <FilterGrid
            tabs={["All", "Industry report", "Guide", "Research brief", "Brochure"]}
            placeholder="Search reports"
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            items={reports.map((r) => ({ key: r.slug, category: r.type, text: `${r.title} ${r.summary} ${r.type}`, node: <ReportCard r={r} /> }))}
          />
        </div>
      </section>
      <NewsletterBand />
    </>
  );
}
