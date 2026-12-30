import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/ui";
import { photos } from "@/lib/photos";
import { ServiceSections } from "@/components/ServiceSections";
import { serviceContent } from "@/lib/service-content";
import { servicePages } from "@/lib/pages";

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

  return (
    <>
      <PageIntro
        path={page.path}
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
      {serviceContent[slug] && <ServiceSections c={serviceContent[slug]} path={`/services/${slug}`} />}
    </>
  );
}
