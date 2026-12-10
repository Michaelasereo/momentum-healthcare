import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Check } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { ApplicationForm } from "@/components/ResourceForms";
import { SectionHeading } from "@/components/ui";
import { getJob, getJobs } from "@/lib/content";
import { site } from "@/lib/site";
import { JobRow } from "../JobRow";

export async function generateStaticParams() {
  return (await getJobs()).filter((j) => j.momentum).map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const j = await getJob((await params).slug);
  return j ? { title: `${j.title} (${j.location})`, description: j.summary } : {};
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold">{title}</h2>
      <ul className="flex flex-col gap-2.5">
        {items.map((t) => (
          <li key={t} className="flex gap-2.5 text-muted">
            <Check className="mt-1 size-4 shrink-0 text-brand-green" aria-hidden />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

async function Role({ params }: { params: PageProps<"/careers/[slug]">["params"] }) {
  const { slug } = await params;
  const job = await getJob(slug);
  if (!job || !job.momentum) notFound();
  const similar = (await getJobs()).filter((j) => j.momentum && j.slug !== slug).slice(0, 2);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.summary,
    employmentType: job.type.toUpperCase().replace("-", "_"),
    hiringOrganization: { "@type": "Organization", name: site.name, sameAs: site.url },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.location, addressCountry: "NG" } },
    datePosted: "2026-12-10",
  };
  return (
    <>
      <PageIntro
        eyebrow={job.team}
        title={job.title}
        crumbs={[{ label: "Careers", href: "/careers" }, { label: job.title }]}
      >
        <ul className="flex flex-wrap gap-2">
          {[job.team, job.location, job.mode, job.type].map((m) => (
            <li key={m} className="rounded-full bg-white px-3 py-1.5 text-sm font-medium">
              {m}
            </li>
          ))}
        </ul>
      </PageIntro>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <h2 className="text-xl font-semibold">About the role</h2>
              <p className="leading-relaxed text-muted">{job.summary}</p>
            </div>
            <List title="What you will do" items={job.duties} />
            <List title="What we are looking for" items={job.requirements} />
            <List title="What we offer" items={job.benefits} />
          </div>
          <aside>
            <div className="sticky top-28 rounded-[var(--radius-card)] border border-line p-6 md:p-8">
              <h2 className="mb-6 text-xl font-semibold">Apply for this role</h2>
              <ApplicationForm role={job.title} />
            </div>
          </aside>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="section bg-surface">
          <div className="container-site flex flex-col gap-8">
            <SectionHeading eyebrow="More roles" title="Similar roles" />
            <div className="flex flex-col gap-4">
              {similar.map((j) => (
                <JobRow key={j.slug} job={j} />
              ))}
            </div>
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

export default function RolePage(props: PageProps<"/careers/[slug]">) {
  return (
    <Suspense fallback={<div className="section container-site min-h-[60vh]" />}>
      <Role params={props.params} />
    </Suspense>
  );
}
