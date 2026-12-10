import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-overrides";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/PageIntro";
import { ArticleCard } from "@/components/cards";
import { FilterGrid } from "@/components/FilterGrid";
import { NewsletterBand } from "@/components/NewsletterBand";
import { Eyebrow, ImagePlaceholder, Photo } from "@/components/ui";
import { getPosts, postCard } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/blog", {
  title: "Blog",
  description: "Insights on digital health, healthcare operations, medical tourism and building the healthcare workforce.",
});
}

export default async function BlogPage() {
  const posts = await getPosts();
  const [featured, ...rest] = posts;
  return (
    <>
      <section className="section bg-surface pt-8 md:pt-12">
        <div className="container-site flex flex-col gap-8">
          <Breadcrumbs items={[{ label: "Resources" }, { label: "Blog" }]} />
          <h1 className="sr-only">Momentum Healthcare blog</h1>
          <Link href={`/blog/${featured.slug}`} className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            {featured.photo ? (
              <Photo photo={featured.photo} priority className="aspect-[4/3] w-full" sizes="(min-width: 1024px) 580px, 100vw" />
            ) : (
              <ImagePlaceholder label="Featured image" className="aspect-[4/3] w-full" />
            )}
            <div className="flex flex-col gap-4">
              <Eyebrow>Featured · {featured.category} · {featured.readMinutes} min read</Eyebrow>
              <p className="text-[30px] font-semibold leading-tight tracking-tight group-hover:text-brand-blue md:text-[44px]">
                {featured.title}
              </p>
              <p className="text-muted md:text-lg">{featured.excerpt}</p>
              <p className="text-sm text-muted">
                {featured.author} · {featured.date}
              </p>
              <span className="inline-flex items-center gap-2 font-medium text-brand-blue">
                Read article <ArrowRight className="size-4" aria-hidden />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <FilterGrid
            tabs={["All", "Consulting", "Digital Health", "Medical Tourism", "Academy", "Products"]}
            placeholder="Search articles"
            items={rest.map((p) => ({
              key: p.slug,
              category: p.category,
              text: `${p.title} ${p.excerpt} ${p.category}`,
              node: <ArticleCard item={postCard(p)} />,
            }))}
          />
        </div>
      </section>

      <NewsletterBand />
    </>
  );
}
