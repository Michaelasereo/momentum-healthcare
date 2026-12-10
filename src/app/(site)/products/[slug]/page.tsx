import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/PageIntro";
import { ProductSymbol } from "@/components/ProductSymbol";
import { SectionHeading } from "@/components/ui";
import { ComingNext } from "@/components/ComingNext";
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
        title={product.title}
        intro={productIntros[slug]}
        crumbs={[{ label: "Products", href: "/products" }, { label: product.title }]}
        primary={{ label: "Request a demo", href: `/request-a-demo?product=${product.slug}` }}
        secondary={{ label: "Download brochure", href: "/reports" }}
      >
        <div className="order-first -mb-2">
          <ProductSymbol glyph={product.glyph} badge={product.badge} size={72} title={`${product.title} symbol`} />
        </div>
      </PageIntro>

      <section className="section" aria-labelledby="screens-heading">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow="Inside the product" title="See the product" />
          <div className="grid gap-6 md:grid-cols-2">
            {product.screens.map((s) => (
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
                  alt={`${product.title}: ${s.caption}`}
                  width={1200}
                  height={750}
                  className="aspect-[1.6] w-full object-cover object-top"
                />
                <figcaption className="px-5 pb-4 pt-3.5 text-[15px] font-medium">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <ComingNext section={product.title} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
