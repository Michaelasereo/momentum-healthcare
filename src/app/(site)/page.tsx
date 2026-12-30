import Link from "next/link";
import { ArticleCard, ProductItem, ServiceCard } from "@/components/cards";
import { Button, Eyebrow, Photo, SectionHeading } from "@/components/ui";
import { ClientLogos } from "@/components/sections";
import { photos } from "@/lib/photos";
import type { Metadata } from "next";
import { getPageOverride, pageMetadata } from "@/lib/page-overrides";
import { getSettings, type HomeSectionKey } from "@/lib/settings";
import { getServiceIcons } from "@/lib/service-icons";
import { Fragment } from "react";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/", {});
}
import { getFeaturedProjects, getLatestPosts } from "@/lib/content";
import { products, services } from "@/lib/site";

export default async function HomePage() {
  const [projects, posts, o, settings, serviceIcons] = await Promise.all([getFeaturedProjects(), getLatestPosts(), getPageOverride("/"), getSettings(), getServiceIcons()]);
  const stats = settings.stats;

  const sections: Record<HomeSectionKey, React.ReactNode> = {
    services: (
    <>
      {/* Services */}
      <section className="section" aria-labelledby="services-heading">
        <div className="container-site flex flex-col gap-10 md:gap-14">
          <SectionHeading
            eyebrow="Our services"
            title="What We Have to Offer"
            intro="From healthcare consulting to digital health innovation, our services are designed to support healthcare organisations and professionals at different stages of their journey."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} icon={serviceIcons[s.slug]} />
            ))}
            <div className="flex flex-col justify-center gap-4 rounded-[var(--radius-card)] bg-brand-blue p-6 text-white md:p-8">
              <h3 className="text-lg font-semibold">Not sure where to start?</h3>
              <p className="text-sm leading-relaxed text-white/85">
                Tell us what your organisation needs and we will point you to the right team.
              </p>
              <Link
                href="/contact"
                className="w-fit rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink hover:bg-surface"
              >
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  ),
    clients: (
    <>
      <ClientLogos intro="We are proud to work with organisations and professionals across the healthcare industry. Our collaborations reflect our commitment to supporting healthcare growth, innovation and improved service delivery." />
    </>
  ),
    about: (
    <>
      {/* About + stats */}
      <section className="section bg-brand-blue text-white">
        <div className="container-site flex flex-col gap-10 md:gap-12">
          <SectionHeading
            light
            eyebrow={settings.homeAbout.eyebrow}
            title={settings.homeAbout.title}
            intro={settings.homeAbout.intro}
          />
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1 border-t border-white/25 pt-5">
                <dt className="order-last text-sm text-white/80">{s.label}</dt>
                <dd className="text-[32px] font-semibold md:text-[44px]">{s.value}</dd>
              </div>
            ))}
          </dl>
          <Button href="/about" variant="inverse" className="w-fit">
            {settings.homeAbout.buttonLabel}
          </Button>
        </div>
      </section>
    </>
  ),
    projects: (
    <>
      {/* Featured projects */}
      <section className="section">
        <div className="container-site flex flex-col gap-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Projects" title="Work we have delivered" />
            <Button href="/projects" variant="link">
              View all projects
            </Button>
          </div>
          <div className="grid gap-8 md:grid-cols-3 md:gap-6">
            {projects.map((p, i) => (
              <ArticleCard key={i} item={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  ),
    products: (
    <>
      {/* Products */}
      <section className="section bg-surface" aria-labelledby="products-heading">
        <div className="container-site flex flex-col gap-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Our products"
              title="Digital Solutions for Better Healthcare Management"
              intro="Specialised digital management solutions for organisations across the healthcare and wellness industry."
            />
            <Button href="/products" variant="link">
              View all products
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {products.map((p) => (
              <ProductItem key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  ),
    insights: (
    <>
      {/* Latest insights */}
      <section className="section">
        <div className="container-site flex flex-col gap-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Insights" title="Latest from our blog" />
            <Button href="/blog" variant="link">
              View all articles
            </Button>
          </div>
          <div className="grid gap-8 md:grid-cols-3 md:gap-6">
            {posts.map((p, i) => (
              <ArticleCard key={i} item={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  ),
  };

  return (
    <>
      {/* Hero */}
      <section className="section pt-12 md:pt-20">
        <div className="container-site flex flex-col gap-10 md:gap-14">
          <div className="flex max-w-[920px] flex-col gap-5 md:gap-6">
            <Eyebrow>{o.eyebrow ?? "Healthcare services and digital health"}</Eyebrow>
            <h1 className="text-[36px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[64px] md:leading-[72px]">
              {o.headline ?? "Your Reliable Partner in Healthcare Services and Digital Health Innovation"}
            </h1>
            <p className="max-w-[640px] text-base leading-relaxed text-muted md:text-lg">
              {o.intro ??
                "We empower healthcare organisations with the expertise, solutions and technology they need to improve operations, deliver better services and grow with confidence."}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/services">Explore Our Services</Button>
              <Button href="/products" variant="secondary">
                Discover Our Products
              </Button>
            </div>
          </div>
          {o.heroImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={o.heroImage} alt={o.heroAlt ?? ""} className="aspect-[4/3] w-full rounded-[var(--radius-card)] object-cover md:aspect-[1200/520]" />
          ) : (
            <Photo photo={photos.hero} priority className="aspect-[4/3] w-full md:aspect-[1200/520]" />
          )}
        </div>
      </section>

      {/* Middle sections: order and visibility set in CMS → Home page */}
      {settings.homeOrder
        .filter((k) => !settings.homeHidden.includes(k))
        .map((k) => (
          <Fragment key={k}>{sections[k]}</Fragment>
        ))}

      {/* Closing CTA */}
      <section className="section pt-0 md:pt-0">
        <div className="container-site">
          <div className="flex flex-col items-center gap-6 rounded-3xl bg-surface px-6 py-12 text-center md:px-16 md:py-20">
            <SectionHeading
              align="center"
              title="Need support for your healthcare organisation?"
              intro="Talk to our team about consulting, our digital products or a product demo."
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Get in touch</Button>
              <Button href="/request-a-demo" variant="secondary">
                Request a demo
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
