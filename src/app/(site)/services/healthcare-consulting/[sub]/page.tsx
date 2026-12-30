import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/ui";
import { photos } from "@/lib/photos";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import { ClosingCTA, FAQ } from "@/components/sections";
import { RelatedProjects } from "@/components/ServiceSections";
import { consultingContent, consultingFaq, consultingShort } from "@/lib/service-content";
import { consultingPages } from "@/lib/pages";

export function generateStaticParams() {
  return Object.keys(consultingPages).map((sub) => ({ sub }));
}


export async function generateMetadata({ params }: PageProps<"/services/healthcare-consulting/[sub]">): Promise<Metadata> {
  const { sub } = await params;
  const page = consultingPages[sub];
  return page ? { title: page.title, description: page.intro } : {};
}

export default async function ConsultingSubPage({ params }: PageProps<"/services/healthcare-consulting/[sub]">) {
  const { sub } = await params;
  const page = consultingPages[sub];
  if (!page) notFound();
  const c = consultingContent[sub];
  return (
    <>
      <PageIntro
        path={page.path}
        eyebrow={page.eyebrow}
        title={page.headline}
        intro={page.intro}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: "Healthcare Consulting", href: "/services/healthcare-consulting" },
          { label: page.title },
        ]}
        primary={{ label: "Talk to a consultant", href: "/contact" }}
      >
        <Photo
          photo={photos.clinic[Object.keys(consultingPages).indexOf(sub) % photos.clinic.length]}
          priority
          className="aspect-[4/3] w-full md:aspect-[1200/480]"
        />
      </PageIntro>
      <section className="section">
        <div className="container-site grid gap-8 lg:grid-cols-2 lg:gap-16">
          <SectionHeading eyebrow="The challenge" title={c.challenge.title} />
          <p className="text-base leading-relaxed text-muted md:text-lg">{c.challenge.body}</p>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow="How we help" title="Our support includes" intro={c.supportIntro} />
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {c.support.map((item, i) => (
              <li key={item} className="flex flex-col gap-3 rounded-[var(--radius-card)] bg-white p-6">
                <span className="text-sm font-semibold text-brand-blue">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-semibold leading-snug">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <RelatedProjects title="Related consulting work" meta={["Healthcare Consulting", "Healthcare Consulting", "Healthcare Consulting"]} />

      <section className="section">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow="Healthcare Consulting" title="Other consulting areas" />
          <div className="grid gap-5 md:grid-cols-3">
            {Object.entries(consultingPages)
              .filter(([k]) => k !== sub)
              .map(([k, p]) => (
                <Link
                  key={k}
                  href={p.path}
                  className="group flex flex-col gap-3 rounded-[var(--radius-card)] border border-line p-6 hover:border-brand-blue/40 md:p-8"
                >
                  <h3 className="text-lg font-semibold leading-snug">{p.title}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-muted">{consultingShort[k]}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:text-brand-blue">
                    Learn more <ArrowRight className="size-4" aria-hidden />
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <FAQ path={page.path} items={consultingFaq(page.title)} />
      <ClosingCTA
        title="Need expert support for your healthcare organisation?"
        intro="Let's discuss your challenges and explore how our consulting services can help."
        primary={{ label: "Speak With a Consultant", href: "/contact" }}
      />
    </>
  );
}
