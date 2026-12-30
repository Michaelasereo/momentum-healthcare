import { getPageOverride } from "@/lib/page-overrides";
import { getMediaFolder } from "@/lib/content";
import { getSettings } from "@/lib/settings";
import { Button, SectionHeading } from "./ui";

/** Client logos, uploaded to the "Client logos" folder of the CMS media library. */
export async function ClientLogos({
  title = "Trusted by Healthcare Organisations",
  intro,
  count = 6,
  tone = "surface",
}: {
  title?: string;
  intro?: string;
  count?: number;
  tone?: "surface" | "white";
}) {
  const logos = await getMediaFolder("clients");
  const tile = `grid h-20 w-40 shrink-0 place-items-center rounded-xl px-5 md:h-24 md:w-52 ${tone === "surface" ? "bg-white" : "bg-surface"}`;
  const items: { key: string; node: React.ReactNode }[] = logos.length
    ? logos.map((l) => ({
        key: l.url,
        // eslint-disable-next-line @next/next/no-img-element
        node: <img src={l.url} alt={l.alt} loading="lazy" className="max-h-12 w-auto max-w-full object-contain md:max-h-14" />,
      }))
    : Array.from({ length: count }, (_, i) => ({ key: String(i), node: <span className="text-sm text-muted">Client logo</span> }));
  // Repeat short lists so one copy is wider than the screen, then render it twice for a seamless loop.
  const row = Array.from({ length: Math.max(1, Math.ceil(8 / items.length)) }, () => items).flat();
  const list = (copy: number) => (
    <ul aria-hidden={copy > 0 || undefined} className="flex shrink-0 gap-4 pr-4 md:gap-6 md:pr-6">
      {row.map((it, i) => (
        <li key={`${copy}-${i}-${it.key}`} className={tile}>
          {copy > 0 || i >= items.length ? <span aria-hidden>{it.node}</span> : it.node}
        </li>
      ))}
    </ul>
  );
  return (
    <section className={`section ${tone === "surface" ? "bg-surface" : ""}`}>
      <div className="container-site flex flex-col gap-10">
        <SectionHeading align="center" title={title} intro={intro} />
      </div>
      <div className="logo-marquee mt-10 overflow-hidden" style={{ ["--marquee-duration" as string]: `${row.length * 3.5}s` }}>
        <div className="logo-marquee-track flex w-max">
          {list(0)}
          {list(1)}
        </div>
      </div>
    </section>
  );
}

export function ClosingCTA({
  title,
  intro,
  primary,
  secondary,
}: {
  title: string;
  intro?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="section">
      <div className="container-site">
        <div className="flex flex-col items-center gap-6 rounded-3xl bg-surface px-6 py-12 text-center md:px-16 md:py-20">
          <SectionHeading align="center" title={title} intro={intro} />
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={primary.href}>{primary.label}</Button>
            {secondary && (
              <Button href={secondary.href} variant="secondary">
                {secondary.label}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export type QA = { q: string; a: string };

export async function FAQ({ items: designed, title = "Frequently asked questions", path }: { items: QA[]; title?: string; path?: string }) {
  // FAQs edited in CMS → Pages replace the designed ones for that page.
  const items = (path && (await getPageOverride(path)).faq) || designed;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
  return (
    <section className="section">
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_2fr]">
        <SectionHeading title={title} />
        <div className="divide-y divide-line border-y border-line">
          {items.map((i) => (
            <details key={i.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-semibold md:text-lg [&::-webkit-details-marker]:hidden">
                {i.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-xl leading-none transition group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{i.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}

/** Numbered principle / step cards. */
export function NumberedCards({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className={`grid gap-5 md:grid-cols-2 ${items.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {items.map((it, i) => (
        <div key={it.title} className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-line bg-white p-6 md:p-8">
          <span className="text-sm font-semibold text-brand-blue">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="text-lg font-semibold">{it.title}</h3>
          <p className="text-sm leading-relaxed text-muted">{it.body}</p>
        </div>
      ))}
    </div>
  );
}

/** Calendly booking embed; set NEXT_PUBLIC_CALENDLY_URL to the custom booking page. */
export async function BookingEmbed({ title = "Book a time" }: { title?: string }) {
  const url = (await getSettings()).calendlyUrl;
  if (!url) {
    return (
      <div className="grid min-h-[420px] place-items-center rounded-[var(--radius-card)] border border-dashed border-line bg-white p-8 text-center text-sm text-muted">
        The booking calendar appears here once the Calendly link is added.
      </div>
    );
  }
  const src = `${url}${url.includes("?") ? "&" : "?"}hide_gdpr_banner=1&primary_color=034caf`;
  return (
    <iframe
      title={title}
      src={src}
      loading="lazy"
      className="h-[700px] w-full rounded-[var(--radius-card)] border border-line bg-white"
    />
  );
}
