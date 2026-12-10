import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Check } from "lucide-react";
import { Breadcrumbs } from "@/components/PageIntro";
import { ArticleCard } from "@/components/cards";
import { NewsletterBand } from "@/components/NewsletterBand";
import { Button, Eyebrow, ImagePlaceholder, Photo, SectionHeading } from "@/components/ui";
import { getPost, getPosts, postCard, type Block } from "@/lib/content";
import { site } from "@/lib/site";
import { tocFromBlocks } from "@/lib/rich-text";

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = await getPost((await params).slug);
  return p ? { title: p.title, description: p.excerpt, openGraph: { type: "article" } } : {};
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-5 text-[17px] leading-[1.75] text-ink/90">
      {blocks.map((b, i) => {
        if (b.type === "html") return <div key={i} className="rich" dangerouslySetInnerHTML={{ __html: b.html }} />;
        if (b.type === "h2")
          return (
            <h2 key={i} id={slugify(b.text)} className="mt-6 scroll-mt-28 text-2xl font-semibold text-ink">
              {b.text}
            </h2>
          );
        if (b.type === "quote")
          return (
            <blockquote key={i} className="my-4 border-l-4 border-brand-blue pl-6 text-xl font-semibold leading-snug text-ink">
              {b.text}
            </blockquote>
          );
        if (b.type === "list")
          return (
            <ul key={i} className="list-disc pl-6">
              {b.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          );
        return <p key={i}>{b.text}</p>;
      })}
    </div>
  );
}

async function Article({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const related = (await getPosts()).filter((p) => p.slug !== slug).slice(0, 3);
  const toc = tocFromBlocks(post.body);
  const url = `${site.url}/blog/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: url,
  };

  return (
    <>
      <article>
        <header className="section bg-surface pt-8 md:pt-12">
          <div className="container-site flex flex-col gap-6">
            <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
            <div className="flex max-w-[860px] flex-col gap-5">
              <Eyebrow>
                {post.category} · {post.readMinutes} min read
              </Eyebrow>
              <h1 className="text-[32px] font-semibold leading-[1.15] tracking-tight md:text-[48px]">{post.title}</h1>
              <p className="text-muted md:text-lg">{post.excerpt}</p>
              <p className="text-sm text-muted">
                {post.author} · {post.date}
              </p>
            </div>
            {post.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={post.image} alt={post.imageAlt ?? ""} className="aspect-[16/7] w-full rounded-[var(--radius-card)] object-cover" />
            ) : post.photo ? (
              <Photo photo={post.photo} priority className="aspect-[4/3] w-full md:aspect-[16/7]" />
            ) : (
              <ImagePlaceholder label="Article image" className="aspect-[16/7] w-full" />
            )}
          </div>
        </header>

        <div className="section">
          <div className="container-site grid gap-12 lg:grid-cols-[220px_1fr_260px]">
            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-28 flex flex-col gap-3 text-sm">
                <p className="font-semibold">On this page</p>
                {toc.map((h) => (
                  <a key={h.id} href={`#${h.id}`} className="text-muted hover:text-brand-blue">
                    {h.text}
                  </a>
                ))}
              </div>
            </nav>

            <div className="flex max-w-[720px] flex-col gap-10">
              <Body blocks={post.body} />
              {post.takeaways && (
                <div className="rounded-[var(--radius-card)] bg-surface p-6 md:p-8">
                  <h2 className="mb-4 text-xl font-semibold">Key takeaways</h2>
                  <ul className="flex flex-col gap-2.5">
                    {post.takeaways.map((t) => (
                      <li key={t} className="flex gap-2.5">
                        <Check className="mt-1 size-4 shrink-0 text-brand-green" aria-hidden />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6 text-sm">
                <span className="font-semibold">Share</span>
                <a className="rounded-full border border-line px-4 py-2 hover:border-brand-blue" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a className="rounded-full border border-line px-4 py-2 hover:border-brand-blue" href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer">X</a>
              </div>
            </div>

            {post.relatedProduct && (
              <aside>
                <div className="sticky top-28 flex flex-col gap-4 rounded-[var(--radius-card)] border border-line p-6">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-brand-blue">Related solution</p>
                  <Link href={`/products/${post.relatedProduct.slug}`} className="text-lg font-semibold hover:text-brand-blue">
                    {post.relatedProduct.title}
                  </Link>
                  <Button href={`/request-a-demo?product=${post.relatedProduct.slug}`}>Request a demo</Button>
                </div>
              </aside>
            )}
          </div>
        </div>
      </article>

      <section className="section bg-surface">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow="Keep reading" title="Related articles" />
          <div className="grid gap-8 md:grid-cols-3 md:gap-6">
            {related.map((p) => (
              <ArticleCard key={p.slug} item={postCard(p)} />
            ))}
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

export default function BlogArticlePage(props: PageProps<"/blog/[slug]">) {
  return (
    <>
      <Suspense fallback={<div className="section container-site min-h-[60vh]" />}>
        <Article params={props.params} />
      </Suspense>
      <NewsletterBand />
    </>
  );
}
