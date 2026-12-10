import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Check } from "lucide-react";
import { Breadcrumbs } from "@/components/PageIntro";
import { ReportForm } from "@/components/ResourceForms";
import { Eyebrow, SectionHeading } from "@/components/ui";
import { getReport, getReports } from "@/lib/content";
import { ReportCard } from "../ReportCard";

export async function generateStaticParams() {
  return (await getReports()).map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/reports/[slug]">): Promise<Metadata> {
  const r = await getReport((await params).slug);
  return r ? { title: r.title, description: r.summary } : {};
}

async function ReportDetail({ params }: { params: PageProps<"/reports/[slug]">["params"] }) {
  const { slug } = await params;
  const r = await getReport(slug);
  if (!r) notFound();
  const related = (await getReports()).filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <section className="section bg-surface pt-8 md:pt-12">
        <div className="container-site flex flex-col gap-8">
          <Breadcrumbs items={[{ label: "Reports", href: "/reports" }, { label: r.title }]} />
          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <div className="flex flex-col gap-5">
              <Eyebrow>
                {r.type} · {r.access} · PDF{r.pages ? `, ${r.pages} pages` : ""}
              </Eyebrow>
              <h1 className="text-[32px] font-semibold leading-[1.15] tracking-tight md:text-[48px]">{r.title}</h1>
              <p className="text-muted md:text-lg">{r.summary}</p>
              <ul className="flex flex-col gap-2.5">
                {["Who the report is for", "What it covers", "Publication date: 2026"].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check className="mt-1 size-4 shrink-0 text-brand-green" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[var(--radius-card)] border border-line bg-white p-6 md:p-8">
              <h2 className="text-xl font-semibold">Download the report</h2>
              <p className="mb-6 mt-1 text-sm text-muted">Enter your details and we will email you the PDF.</p>
              <ReportForm report={r.title} fileUrl={r.fileUrl} sourcePage={`/reports/${r.slug}`} />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow="More resources" title="Related reports" />
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((x) => (
              <ReportCard key={x.slug} r={x} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function ReportPage(props: PageProps<"/reports/[slug]">) {
  return (
    <Suspense fallback={<div className="section container-site min-h-[60vh]" />}>
      <ReportDetail params={props.params} />
    </Suspense>
  );
}
