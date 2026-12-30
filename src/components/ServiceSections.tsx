import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { ServiceContent } from "@/lib/service-content";
import { photos } from "@/lib/photos";
import { ArticleCard } from "./cards";
import { Button, SectionHeading } from "./ui";
import { ClosingCTA, FAQ, NumberedCards } from "./sections";
import { StatsBand } from "./StatsBand";

export function ServiceSections({ c, path }: { c: ServiceContent; path?: string }) {
  return (
    <>
      {c.overview && (
        <section className="section">
          <div className="container-site grid gap-8 lg:grid-cols-2 lg:gap-16">
            <SectionHeading eyebrow={c.overview.eyebrow} title={c.overview.title} />
            <div className="flex flex-col gap-5 text-base leading-relaxed text-muted md:text-lg">
              {c.overview.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {path && <StatsBand path={path} />}

      <section className="section bg-surface">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow={c.challenges.eyebrow} title={c.challenges.title} intro={c.challenges.intro} />
          <NumberedCards items={c.challenges.items} />
        </div>
      </section>

      <section className="section">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow={c.help.eyebrow} title={c.help.title} intro={c.help.intro} />
          <ol className="divide-y divide-line border-y border-line">
            {c.help.items.map((h, i) => (
              <li key={h.title} className="grid gap-4 py-8 md:grid-cols-[80px_1fr_1fr] md:gap-8">
                <span className="text-sm font-semibold text-brand-blue">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-semibold leading-snug">{h.title}</h3>
                <div className="flex flex-col gap-4">
                  {h.body && <p className="leading-relaxed text-muted">{h.body}</p>}
                  {h.bullets && (
                    <ul className="flex flex-col gap-2">
                      {h.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5 text-sm">
                          <Check className="mt-0.5 size-4 shrink-0 text-brand-green" aria-hidden />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  {h.link && (
                    <Link href={h.link.href} className="inline-flex w-fit items-center gap-2 text-sm font-medium text-brand-blue">
                      {h.link.label} <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <RelatedProjects title={c.projectsTitle} meta={c.projectsMeta} />

      {c.statement && (
        <section className="section bg-brand-blue text-white">
          <div className="container-site flex max-w-[900px] flex-col gap-5">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-white/80">{c.statement.eyebrow}</p>
            <p className="text-[26px] font-semibold leading-snug md:text-[36px]">{c.statement.title}</p>
            {c.statement.body && <p className="leading-relaxed text-white/85 md:text-lg">{c.statement.body}</p>}
          </div>
        </section>
      )}

      <FAQ path={path} items={c.faq} />
      <ClosingCTA title={c.cta.title} intro={c.cta.intro} primary={{ label: c.cta.label, href: c.cta.href }} />
    </>
  );
}

export function RelatedProjects({ title, meta }: { title: string; meta: string[] }) {
  return (
    <section className="section bg-surface">
      <div className="container-site flex flex-col gap-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Projects" title={title} />
          <Button href="/projects" variant="link">
            View all projects
          </Button>
        </div>
        <div className="grid gap-8 md:grid-cols-3 md:gap-6">
          {meta.map((m, i) => (
            <ArticleCard
              key={i}
              item={{
                href: "/projects",
                meta: `${m} · Project`,
                title: "Project name and short outcome, to be confirmed by Momentum",
                photo: photos.projects[i % photos.projects.length],
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
