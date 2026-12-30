import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-overrides";
import Link from "next/link";
import { ArrowRight, Layers, LayoutGrid } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Photo, SectionHeading } from "@/components/ui";
import { ClientLogos, ClosingCTA, NumberedCards } from "@/components/sections";
import { photos } from "@/lib/photos";
import { TeamGrid } from "@/components/TeamGrid";
import { getTeam } from "@/lib/team";

const intro =
  "Momentum Healthcare is a healthcare services and technology organisation committed to supporting the growth and development of the healthcare industry through professional services, innovative solutions and strategic partnerships.";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/about", { title: "About Us", description: intro });
}

const whatWeDo = [
  { title: "Healthcare Consulting", href: "/services/healthcare-consulting", body: "Consulting and advisory support to improve operations, strengthen strategies, manage workforce and make informed business decisions." },
  { title: "Health Digital Marketing", href: "/services/health-digital-marketing", body: "Visibility, communication and audience connection through media management, public relations and digital marketing." },
  { title: "Medical Tourism", href: "/services/medical-tourism", body: "Connecting patients with healthcare providers beyond their immediate locations and supporting the coordination of their journeys." },
  { title: "Momentum Academy", href: "/services/momentum-academy", body: "Mentorship, training, educational opportunities and career development for healthcare professionals." },
  { title: "Digital Health Software Development", href: "/services/digital-health-software-development", body: "Digital solutions that improve operations, manage information and support technology-driven healthcare." },
  { title: "Our Products", href: "/products", body: "Specialised digital management solutions for hospitals, dental practices, pharmacies, gyms and spas, physiotherapy and occupational health." },
];

export default async function AboutPage() {
  const team = await getTeam();
  return (
    <>
      <PageIntro
        path="/about"
        eyebrow="Who we are"
        title="Advancing Healthcare Through Expertise, Innovation and Meaningful Partnerships."
        intro={intro}
        crumbs={[{ label: "About Us" }, { label: "Company Overview" }]}
      >
        <Photo photo={photos.about} priority className="aspect-[4/3] w-full md:aspect-[1200/480]" />
      </PageIntro>

      <section className="section">
        <div className="container-site grid gap-8 lg:grid-cols-2 lg:gap-16">
          <SectionHeading eyebrow="Our story" title="Healthcare is constantly evolving" />
          <div className="flex flex-col gap-5 text-base leading-relaxed text-muted md:text-lg">
            <p>
              The organisations operating within the industry face increasingly complex demands. From managing healthcare
              facilities and developing skilled professionals to adopting new technologies and improving access to
              healthcare services, there is a growing need for reliable partners who understand the industry.
            </p>
            <p>
              We work across multiple areas of healthcare, providing services that address the needs of healthcare
              organisations, professionals, businesses and individuals.
            </p>
            <p>
              By bringing together healthcare knowledge, professional expertise and technology, we help our clients
              address challenges, explore opportunities and make meaningful progress.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading
            eyebrow="What we stand for"
            title="Our approach is built around three principles"
            intro="Improving healthcare requires collaboration, innovation, continuous development and solutions that respond to the realities of the industry."
          />
          <NumberedCards
            items={[
              { title: "Understanding Healthcare", body: "We recognise the unique challenges and opportunities within the healthcare industry, informed by an understanding of healthcare operations and professional needs." },
              { title: "Driving Innovation", body: "We embrace new ideas, technology and improved ways of working to address existing challenges and create opportunities for progress." },
              { title: "Creating Meaningful Impact", body: "We focus on services and solutions that create value for the organisations, professionals and individuals we work with." },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading
            eyebrow="What we do"
            title="Support across the healthcare ecosystem"
            intro="Our operations span different areas of the healthcare ecosystem, allowing us to support a broad range of needs."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {whatWeDo.map((w, i) => (
              <Link
                key={w.href}
                href={w.href}
                className="group flex flex-col gap-4 rounded-[var(--radius-card)] border border-line p-6 transition hover:border-brand-blue/40 hover:shadow-lg hover:shadow-navy/5 md:p-8"
              >
                <span className="grid size-10 place-items-center rounded-[10px] bg-tint-blue text-brand-blue">
                  {i === whatWeDo.length - 1 ? <LayoutGrid className="size-5" /> : <Layers className="size-5" />}
                </span>
                <h3 className="text-lg font-semibold">{w.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-muted">{w.body}</p>
                <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:text-brand-blue">
                  Learn more <ArrowRight className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-site flex flex-col gap-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our team"
              title="The people behind Momentum"
              intro="A team with backgrounds across healthcare consulting, digital technology, marketing, business development and professional training."
            />
            <Link href="/about/team" className="inline-flex shrink-0 items-center gap-2 font-medium text-brand-blue hover:underline">
              Meet the full team <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <TeamGrid members={team} limit={4} />
        </div>
      </section>

      <section className="section bg-brand-blue text-white">
        <div className="container-site flex flex-col gap-10">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-white/80">Mission, vision and commitment</p>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              ["Our Mission", "To advance global health by providing innovative services in media management, healthcare consulting, medical tourism, digital health software development and professional training."],
              ["Our Vision", "To revolutionise healthcare globally by building momentum through innovative solutions, meaningful connections and empowered professionals, ensuring access to exceptional care for all."],
              ["Our Commitment", "To keep supporting healthcare organisations, professionals and individuals, and to build partnerships for a more efficient, connected and progressive healthcare ecosystem."],
            ].map(([t, b]) => (
              <div key={t} className="flex flex-col gap-3 border-t border-white/25 pt-6">
                <h2 className="text-2xl font-semibold">{t}</h2>
                <p className="leading-relaxed text-white/85">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientLogos tone="white" />

      <ClosingCTA
        title="Work with Momentum Healthcare"
        intro="Explore our services and products, or talk to our team about what your organisation needs."
        primary={{ label: "Explore Our Services", href: "/services" }}
        secondary={{ label: "Discover Our Products", href: "/products" }}
      />
    </>
  );
}
