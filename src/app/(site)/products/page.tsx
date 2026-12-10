import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-overrides";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { ProductItem } from "@/components/cards";
import { DocsResources } from "@/components/ProductSections";
import { ClosingCTA } from "@/components/sections";
import { Button, SectionHeading } from "@/components/ui";
import { productFit } from "@/lib/product-content";
import { products } from "@/lib/site";

const intro =
  "Different healthcare establishments have different operational needs. At Momentum Healthcare, we provide specialised digital management solutions designed to support organisations across various sectors of the healthcare and wellness industry.";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/products", { title: "Our Products", description: intro });
}

export default function ProductsPage() {
  return (
    <>
      <PageIntro
        path="/products"
        eyebrow="Our products"
        title="Digital Solutions for Better Healthcare Management"
        intro={intro}
        crumbs={[{ label: "Products" }]}
        primary={{ label: "Request a demo", href: "/request-a-demo" }}
        secondary={{ label: "Documentation and training", href: "#resources" }}
      />

      <section className="section">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading
            eyebrow="All products"
            title="Explore our range of products"
            intro="Discover solutions tailored to your organisation's operations."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {products.map((p) => (
              <ProductItem key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-site flex flex-col gap-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Find your fit" title="Which product is right for you?" intro="Match your organisation to the product built for it." />
            <Button href="/contact" variant="link">
              Not sure? Talk to us
            </Button>
          </div>
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-tint-blue text-xs uppercase tracking-[0.08em] text-brand-blue">
                <tr>
                  <th scope="col" className="px-5 py-4 font-medium">If you run</th>
                  <th scope="col" className="px-5 py-4 font-medium">Choose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {productFit.map(([who, slug]) => {
                  const p = products.find((x) => x.slug === slug)!;
                  return (
                    <tr key={slug}>
                      <td className="px-5 py-4 text-muted">{who}</td>
                      <td className="px-5 py-4">
                        <Link href={`/products/${slug}`} className="inline-flex items-center gap-2 font-semibold hover:text-brand-blue">
                          {p.title} <ArrowRight className="size-4" aria-hidden />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <DocsResources />

      <ClosingCTA
        title="See our products in action"
        intro="Book a demo and we will walk you through the product that fits your organisation."
        primary={{ label: "Request a demo", href: "/request-a-demo" }}
        secondary={{ label: "Contact sales", href: "/contact" }}
      />
    </>
  );
}
