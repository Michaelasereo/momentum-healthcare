import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-overrides";
import { Suspense } from "react";
import { PageIntro } from "@/components/PageIntro";
import { LeadForm } from "@/components/LeadForm";
import { BookingEmbed, FAQ } from "@/components/sections";
import { SectionHeading } from "@/components/ui";
import { products } from "@/lib/site";

const intro =
  "Tell us about your organisation, pick a time, and we will walk you through the product that fits your team.";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/request-a-demo", { title: "Request a Demo", description: intro });
}

const steps = ["Tell us what you need", "Pick a date and time", "Get a walkthrough tailored to your team"];

export default function DemoPage() {
  return (
    <>
      <PageIntro path="/request-a-demo" eyebrow="Request a demo" title="See our products in action" intro={intro} crumbs={[{ label: "Request a Demo" }]} />

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <aside className="flex flex-col gap-6">
            <h2 className="text-xl font-semibold">What to expect</h2>
            <ol className="flex flex-col gap-4">
              {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-blue text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </aside>
          <div className="rounded-[var(--radius-card)] border border-line p-6 md:p-10">
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.12em] text-brand-blue">Step 1 of 2 · Your details</p>
            <Suspense>
              <LeadForm
                kind="demo"
                sourcePage="/request-a-demo"
                products={products.map((p) => ({ slug: p.slug, title: p.title }))}
                submitLabel="Send request"
              />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="section bg-surface" id="book">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading
            eyebrow="Step 2 of 2"
            title="Pick a date and time"
            intro="Times shown in West Africa Time. You will get a calendar invite by email."
          />
          <BookingEmbed title="Book a product demo" />
        </div>
      </section>

      <FAQ
        items={[
          { q: "How long is a demo?", a: "Most demos take 30 to 45 minutes, including time for your questions." },
          { q: "Can my whole team join?", a: "Yes. Add your colleagues to the calendar invite so everyone who will use the product can see it." },
          { q: "Is the demo free?", a: "Yes. Demos are free and there is no obligation to buy." },
          { q: "What happens after the demo?", a: "We send a summary and a proposal based on your organisation's needs, and answer any follow-up questions." },
        ]}
      />
    </>
  );
}
