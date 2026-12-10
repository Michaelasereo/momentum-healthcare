import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import type { Report } from "@/lib/content";

export function ReportCard({ r }: { r: Report }) {
  return (
    <Link
      href={`/reports/${r.slug}`}
      className="group flex h-full flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-white p-6 transition hover:border-brand-blue/40 hover:shadow-lg hover:shadow-navy/5"
    >
      <span className="grid size-11 place-items-center rounded-[10px] bg-tint-blue text-brand-blue">
        <FileText className="size-5" aria-hidden />
      </span>
      <p className="text-xs font-medium uppercase tracking-[0.1em] text-brand-blue">
        {r.type} · {r.access} · PDF
      </p>
      <h3 className="text-lg font-semibold leading-snug group-hover:text-brand-blue">{r.title}</h3>
      <p className="flex-1 text-sm text-muted">{r.summary}</p>
      <span className="inline-flex items-center gap-2 text-sm font-medium">
        Download <ArrowRight className="size-4" aria-hidden />
      </span>
    </Link>
  );
}
