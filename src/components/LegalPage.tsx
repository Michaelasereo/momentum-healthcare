import { PageIntro } from "./PageIntro";

export type LegalSection = { heading: string; body?: string; list?: string[] };

const id = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function LegalPage({ path, title, intro, updated, sections }: { path: string; title: string; intro: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <PageIntro path={path} eyebrow="Legal" title={title} intro={intro} crumbs={[{ label: title }]} />
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[240px_1fr]">
          <nav aria-label="Contents" className="hidden lg:block">
            <div className="sticky top-28 flex flex-col gap-3 text-sm">
              <p className="font-semibold">Contents</p>
              {sections.map((s) => (
                <a key={s.heading} href={`#${id(s.heading)}`} className="text-muted hover:text-brand-blue">
                  {s.heading}
                </a>
              ))}
            </div>
          </nav>
          <div className="flex max-w-[720px] flex-col gap-10">
            <p className="text-sm text-muted">Last updated: {updated}</p>
            {sections.map((s) => (
              <section key={s.heading} id={id(s.heading)} className="flex scroll-mt-28 flex-col gap-3">
                <h2 className="text-2xl font-semibold">{s.heading}</h2>
                {s.body && <p className="leading-relaxed text-muted">{s.body}</p>}
                {s.list && (
                  <ul className="list-disc pl-6 leading-relaxed text-muted">
                    {s.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <p className="rounded-2xl bg-tint-yellow p-5 text-sm">
              Draft text. Final legal wording to be supplied by Momentum Healthcare or its legal adviser.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
