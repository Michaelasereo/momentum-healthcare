import Link from "next/link";
import { ArrowRight, BookOpen, Check, Download, GraduationCap, Wrench } from "lucide-react";
import { docsResources } from "@/lib/product-content";
import { SectionHeading } from "./ui";

const icons = [BookOpen, Wrench, GraduationCap, Download];

/** Documentation, training and support links (the client wanted these easy to find). */
export function DocsResources() {
  return (
    <section className="section bg-surface" id="resources">
      <div className="container-site flex flex-col gap-10">
        <SectionHeading
          eyebrow="Resources"
          title="Documentation, training and support"
          intro="Guides and training so your team can get started and stay productive."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {docsResources.map((d, i) => {
            const Icon = icons[i];
            return (
              <Link
                key={d.title}
                href="/reports"
                className="group flex flex-col gap-3 rounded-[var(--radius-card)] bg-white p-6 transition hover:shadow-lg hover:shadow-navy/5"
              >
                <span className="grid size-10 place-items-center rounded-[10px] bg-tint-blue text-brand-blue">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="font-semibold">{d.title}</h3>
                <p className="flex-1 text-sm text-muted">{d.body}</p>
                <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:text-brand-blue">
                  {d.action} <ArrowRight className="size-4" aria-hidden />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {features.map((f) => (
        <li key={f} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3.5 text-sm font-medium">
          <Check className="size-4 shrink-0 text-brand-green" aria-hidden />
          {f}
        </li>
      ))}
    </ul>
  );
}

export function WorkflowSteps({ steps }: { steps: string[] }) {
  return (
    <ol className="grid gap-4 md:grid-cols-5">
      {steps.map((s, i) => (
        <li key={s} className="relative flex flex-col gap-3 rounded-[var(--radius-card)] border border-line bg-white p-5">
          <span className="grid size-9 place-items-center rounded-full bg-brand-blue text-sm font-semibold text-white">{i + 1}</span>
          <span className="font-semibold leading-snug">{s}</span>
        </li>
      ))}
    </ol>
  );
}
