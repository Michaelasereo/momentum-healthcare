import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/ui";
import { photos } from "@/lib/photos";
import { ServiceCard } from "@/components/cards";
import { services } from "@/lib/site";

const intro =
  "At Momentum Healthcare, we provide a range of professional services designed to support healthcare organisations, professionals and businesses across the healthcare industry.";

export const metadata: Metadata = { title: "Our Services", description: intro };

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our services"
        title="Our Services"
        intro={intro}
        crumbs={[{ label: "Services" }]}
        primary={{ label: "Get in touch", href: "/contact" }}
        secondary={{ label: "Request a demo", href: "/request-a-demo" }}
      >
        <Photo photo={photos.hero} priority className="aspect-[4/3] w-full md:aspect-[1200/480]" />
      </PageIntro>
      <section className="section">
        <div className="container-site grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>
    </>
  );
}
