import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-overrides";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Photo, SectionHeading } from "@/components/ui";
import { ClosingCTA } from "@/components/sections";
import { photos } from "@/lib/photos";
import { services } from "@/lib/site";

const intro =
  "At Momentum Healthcare, we provide a range of professional services designed to support healthcare organisations, professionals and businesses across the healthcare industry.";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/services", { title: "Our Services", description: intro });
}

const blurbs: Record<string, string> = {
  "health-digital-marketing": "We help healthcare organisations and brands improve their visibility, communicate their value and connect with their target audiences through strategic media management.",
  "digital-health-software-development": "We develop digital solutions that help healthcare organisations improve their processes, manage information and embrace technology-driven healthcare delivery.",
  "healthcare-consulting": "We provide professional guidance and support to healthcare organisations, helping them strengthen their operations, make informed decisions and pursue sustainable growth.",
  "momentum-academy": "We support learning, professional development and capacity building within the healthcare industry through training, mentorship and educational opportunities.",
  "medical-tourism": "We facilitate connections between patients and healthcare providers, helping individuals explore medical treatment opportunities and access healthcare services beyond their immediate locations.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        path="/services"
        eyebrow="Our services"
        title="Our Services"
        intro={intro}
        crumbs={[{ label: "Services" }]}
        primary={{ label: "Get in touch", href: "/contact" }}
        secondary={{ label: "Request a demo", href: "/request-a-demo" }}
      />

      <section className="section">
        <div className="container-site grid gap-6 text-base leading-relaxed text-muted md:text-lg lg:grid-cols-2 lg:gap-16">
          <p className="text-xl font-semibold leading-snug text-ink md:text-2xl">
            From strategic consulting and healthcare digital marketing to medical tourism, professional development and
            digital health technology, our services address different needs within the healthcare ecosystem.
          </p>
          <p>
            We combine industry knowledge, professional expertise and innovative approaches to help our clients navigate
            challenges, identify opportunities and achieve their objectives.
          </p>
        </div>
      </section>

      <section className="section pt-0 md:pt-0">
        <div className="container-site flex flex-col gap-14">
          <SectionHeading eyebrow="Our service areas" title="Five ways we support healthcare" />
          {services.map((s, i) => (
            <article key={s.slug} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <Photo
                photo={photos.services[s.slug]}
                className={`aspect-[4/3] w-full ${i % 2 ? "lg:order-last" : ""}`}
                sizes="(min-width: 1024px) 580px, 100vw"
              />
              <div className="flex flex-col gap-4">
                <span className="text-sm font-semibold text-brand-blue">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="text-[26px] font-semibold leading-tight md:text-[32px]">{s.title}</h2>
                <p className="leading-relaxed text-muted">{blurbs[s.slug]}</p>
                {s.children && (
                  <ul className="flex flex-col gap-2">
                    {s.children.map((c) => (
                      <li key={c.slug}>
                        <Link href={`/services/${s.slug}/${c.slug}`} className="flex gap-2.5 text-sm hover:text-brand-blue">
                          <Check className="mt-0.5 size-4 shrink-0 text-brand-green" aria-hidden />
                          {c.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                <Link href={`/services/${s.slug}`} className="inline-flex w-fit items-center gap-2 font-medium text-brand-blue">
                  Explore {s.title} <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClosingCTA
        title="Not sure which service fits?"
        intro="Tell us what your organisation needs and we will connect you with the right team."
        primary={{ label: "Get in touch", href: "/contact" }}
        secondary={{ label: "Request a demo", href: "/request-a-demo" }}
      />
    </>
  );
}
