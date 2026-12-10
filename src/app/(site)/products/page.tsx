import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ProductItem } from "@/components/cards";
import { products } from "@/lib/site";

const intro =
  "Different healthcare establishments have different operational needs. At Momentum Healthcare, we provide specialised digital management solutions designed to support organisations across various sectors of the healthcare and wellness industry.";

export const metadata: Metadata = { title: "Our Products", description: intro };

export default function ProductsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our products"
        title="Digital Solutions for Better Healthcare Management"
        intro={intro}
        crumbs={[{ label: "Products" }]}
        primary={{ label: "Request a demo", href: "/request-a-demo" }}
      />
      <section className="section">
        <div className="container-site grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {products.map((p) => (
            <ProductItem key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
