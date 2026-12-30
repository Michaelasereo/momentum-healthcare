import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/PageIntro";
import { ProductLogo } from "@/components/ProductSymbol";
import { SectionHeading } from "@/components/ui";
import { DocsResources, FeatureList, WorkflowSteps } from "@/components/ProductSections";
import { ClientLogos, ClosingCTA, FAQ } from "@/components/sections";
import { productContent } from "@/lib/product-content";
import { getPageOverride } from "@/lib/page-overrides";
import { productIntros } from "@/lib/pages";
import { products, site } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}


export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  return product ? { title: product.title, description: productIntros[slug] } : {};
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  const c = productContent[slug];
  const override = await getPageOverride(`/products/${slug}`);
  const features = override.features ?? c?.features;
  const screens = override.screens ?? product.screens;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.title,
    applicationCategory: "HealthApplication",
    operatingSystem: "Web",
    description: productIntros[slug],
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <>
      <PageIntro
        path={`/products/${product.slug}`}
        title={product.title}
        intro={productIntros[slug]}
        crumbs={[{ label: "Products", href: "/products" }, { label: product.title }]}
        primary={{ label: "Request a demo", href: `/request-a-demo?product=${product.slug}` }}
        secondary={{ label: "Documentation and training", href: "#resources" }}
        icon={<ProductLogo glyph={product.glyph} badge={product.badge} label={product.logoLabel} title={`Momentum ${product.title} logo`} />}
      />

      <section className="section">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow="Who it is for" title={c.audience} />
          <div className="grid gap-5 md:grid-cols-3">
            {c.roles.map((r) => (
              <div key={r.title} className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-line p-6 md:p-8">
                <h3 className="text-lg font-semibold">{r.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {features && features.length > 0 && (
        <section className="section pt-0 md:pt-0">
          <div className="container-site flex flex-col gap-8">
            <SectionHeading eyebrow="Key features" title="What the product covers" />
            <FeatureList features={features} />
          </div>
        </section>
      )}

      <section className="section bg-surface">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow="How it works" title={c.workflowTitle} />
          <WorkflowSteps steps={c.workflow} />
        </div>
      </section>

      {screens.length > 0 && (
      <section className="section" aria-labelledby="screens-heading">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow="Inside the product" title="See the product" />
          <div className="grid gap-6 md:grid-cols-2">
            {screens.map((s) => (
              <figure
                key={s.src}
                className="overflow-hidden rounded-[var(--radius-card)] border border-placeholder bg-white shadow-[0_12px_32px_rgba(10,34,70,0.10)]"
              >
                <div className="flex gap-1.5 bg-surface px-3.5 py-2.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-brand-red" />
                  <span className="size-2.5 rounded-full bg-brand-yellow" />
                  <span className="size-2.5 rounded-full bg-brand-green" />
                </div>
                <Image
                  src={s.src}
                  alt={s.caption ? `${product.title}: ${s.caption}` : `${product.title} screen`}
                  width={1200}
                  height={750}
                  className="aspect-[1.6] w-full object-cover object-top"
                />
                {s.caption && <figcaption className="px-5 pb-4 pt-3.5 text-[15px] font-medium">{s.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      </section>
      )}
      <DocsResources />

      <section className="section">
        <div className="container-site flex max-w-[880px] flex-col items-center gap-5 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-brand-blue">Trusted by Healthcare Organisations</p>
          <blockquote className="text-[22px] font-semibold leading-snug md:text-[30px]">
            “Client testimonial about the {product.title}, to be confirmed with Momentum.”
          </blockquote>
          <p className="text-sm text-muted">Name, Role, Organisation</p>
        </div>
      </section>

      <ClientLogos />
      <FAQ path={`/products/${product.slug}`} items={c.faq} />
      <ClosingCTA
        title={`See the ${product.title} in action`}
        intro="Book a demo with our team and see how it fits your organisation."
        primary={{ label: "Request a demo", href: `/request-a-demo?product=${product.slug}` }}
        secondary={{ label: "Contact sales", href: "/contact" }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
