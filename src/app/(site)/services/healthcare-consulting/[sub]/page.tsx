import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/ui";
import { photos } from "@/lib/photos";
import { ComingNext } from "@/components/ComingNext";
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
  return (
    <>
      <PageIntro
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
      <ComingNext section={page.title} />
    </>
  );
}
