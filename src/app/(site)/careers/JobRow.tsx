import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Job } from "@/lib/content";

export function JobRow({ job }: { job: Job }) {
  const meta = [job.team, job.location, job.mode, job.type].filter(Boolean);
  const inner = (
    <>
      <div className="flex flex-col gap-2">
        {job.employer && <p className="text-xs font-medium uppercase tracking-[0.1em] text-muted">{job.employer}</p>}
        <h3 className="text-lg font-semibold group-hover:text-brand-blue">{job.title}</h3>
        <ul className="flex flex-wrap gap-2">
          {meta.map((m) => (
            <li key={m} className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted">
              {m}
            </li>
          ))}
        </ul>
        {job.closes && <p className="text-xs text-muted">Closes {job.closes}</p>}
      </div>
      <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-brand-blue">
        {job.momentum ? (
          <>
            View role <ArrowRight className="size-4" aria-hidden />
          </>
        ) : (
          <>
            Apply externally <ExternalLink className="size-4" aria-hidden />
          </>
        )}
      </span>
    </>
  );
  const cls =
    "group flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-white p-6 transition hover:border-brand-blue/40 md:flex-row md:items-center md:justify-between";
  return job.momentum ? (
    <Link href={`/careers/${job.slug}`} className={cls}>
      {inner}
    </Link>
  ) : (
    <a href={job.applyUrl ?? "#"} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  );
}
