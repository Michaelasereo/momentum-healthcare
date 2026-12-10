import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/ui";
import { photos } from "@/lib/photos";
import { ComingNext } from "@/components/ComingNext";
import { consultingPages, servicePages } from "@/lib/pages";
import { services } from "@/lib/site";

export function generateStaticParams() {
  return Object.keys(servicePages).map((slug) => ({ slug }));
}


export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = servicePages[slug];
  return page ? { title: page.title, description: page.intro } : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const page = servicePages[slug];
  if (!page) notFound();
  const service = services.find((s) => s.slug === slug);

  return (
    <>
      <PageIntro
        eyebrow={page.eyebrow}
        title={page.headline}
        intro={page.intro}
        crumbs={[{ label: "Services", href: "/services" }, { label: page.title }]}
        primary={{ label: "Talk to our team", href: "/contact" }}
      >
        {photos.services[slug] && (
          <Photo photo={photos.services[slug]} priority className="aspect-[4/3] w-full md:aspect-[1200/480]" />
        )}
      </PageIntro>
      {service?.children && (
        <section className="section">
          <div className="container-site grid gap-5 md:grid-cols-2">
            {service.children.map((c) => (
              <Link
                key={c.slug}
                href={`/services/${slug}/${c.slug}`}
                className="group flex flex-col gap-3 rounded-[var(--radius-card)] border border-line p-6 hover:border-brand-blue/40 md:p-8"
              >
                <h2 className="text-lg font-semibold">{c.title}</h2>
                <p className="text-sm leading-relaxed text-muted">{consultingPages[c.slug]?.intro}</p>
                <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:text-brand-blue">
                  Learn more <ArrowRight className="size-4" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
      <ComingNext section={page.title} />
    </>
  );
}
