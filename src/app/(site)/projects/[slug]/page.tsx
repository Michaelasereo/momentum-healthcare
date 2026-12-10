import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/PageIntro";
import { ArticleCard } from "@/components/cards";
import { ClosingCTA } from "@/components/sections";
import { Eyebrow, ImagePlaceholder, Photo, SectionHeading } from "@/components/ui";
import { getProject, getProjects, projectCard } from "@/lib/content";
import { services } from "@/lib/site";

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = await getProject((await params).slug);
  return p ? { title: p.title, description: `${p.service} project for a ${p.sector.toLowerCase()} client.` } : {};
}

async function ProjectDetail({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) notFound();
  const related = (await getProjects()).filter((x) => x.slug !== slug).slice(0, 3);
  const service = services.find((s) => p.service.startsWith(s.title.split(" ")[0]));
  const facts = [
    ["Client", p.client],
    ["Sector", p.sector],
    ["Service", p.service],
    ["Year", p.year],
  ];
  return (
    <>
      <section className="section bg-surface pt-8 md:pt-12">
        <div className="container-site flex flex-col gap-8">
          <Breadcrumbs items={[{ label: "Projects", href: "/projects" }, { label: p.title }]} />
          <div className="flex max-w-[860px] flex-col gap-4">
            <Eyebrow>
              {p.service} · {p.sector}
            </Eyebrow>
            <h1 className="text-[32px] font-semibold leading-[1.15] tracking-tight md:text-[48px]">{p.title}</h1>
          </div>
          <dl className="grid grid-cols-2 gap-6 border-y border-line py-6 md:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          {p.photo ? (
            <Photo photo={p.photo} priority className="aspect-[4/3] w-full md:aspect-[16/7]" />
          ) : (
            <ImagePlaceholder label="Project image" className="aspect-[16/7] w-full" />
          )}
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-10 md:grid-cols-2 md:gap-x-16 md:gap-y-12">
          {p.story.map((s) => (
            <div key={s.heading} className="flex flex-col gap-3">
              <h2 className="text-2xl font-semibold">{s.heading}</h2>
              <p className="leading-relaxed text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {p.results.length > 0 && (
        <section className="section bg-brand-blue text-white">
          <dl className="container-site grid gap-8 md:grid-cols-3">
            {p.results.map((r, i) => (
              <div key={i} className="flex flex-col gap-1 border-t border-white/25 pt-5">
                <dd className="text-[40px] font-semibold">{r.value}</dd>
                <dt className="order-first text-sm text-white/80 md:order-none">{r.label}</dt>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="section bg-surface">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow="More work" title="Related projects" />
          <div className="grid gap-8 md:grid-cols-3 md:gap-6">
            {related.map((r) => (
              <ArticleCard key={r.slug} item={projectCard(r)} />
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA
        title="Have a similar project in mind?"
        intro="Tell us about it and we will put you in touch with the right team."
        primary={{ label: "Discuss a similar project", href: "/contact" }}
        secondary={service ? { label: `Explore ${service.title}`, href: `/services/${service.slug}` } : undefined}
      />
    </>
  );
}

export default function ProjectPage(props: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<div className="section container-site min-h-[60vh]" />}>
      <ProjectDetail params={props.params} />
    </Suspense>
  );
}
