import Link from "next/link";
import { Pencil } from "lucide-react";
import { Empty, LinkButton, PageHeader, StatusPill, Tabs } from "./ui";
import { timeAgo } from "@/lib/admin";

export type Row = { id: string; title: string; sub?: string | null; meta?: string | null; status: string; updated_at: string };

export function ContentList({
  title,
  intro,
  base,
  newLabel,
  rows,
  tab,
  columns = ["Title", "Category", "Status", "Updated"],
}: {
  title: string;
  intro: string;
  base: string;
  newLabel: string;
  rows: Row[];
  tab: string;
  columns?: string[];
}) {
  const counts = (st: string) => rows.filter((r) => r.status === st).length;
  const shown = tab === "all" ? rows : rows.filter((r) => r.status === tab);
  return (
    <>
      <PageHeader title={title} intro={intro}>
        <LinkButton href={`${base}/new`} primary>+ {newLabel}</LinkButton>
      </PageHeader>
      <Tabs
        base={base}
        current={tab}
        tabs={[
          { key: "all", label: "All", count: rows.length },
          { key: "published", label: "Published", count: counts("published") },
          { key: "draft", label: "Drafts", count: counts("draft") },
          { key: "scheduled", label: "Scheduled", count: counts("scheduled") },
        ]}
      />
      {shown.length ? (
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="border-b border-line text-left text-xs uppercase tracking-[0.06em] text-muted">
              <tr>
                {columns.map((c) => (
                  <th key={c} className="px-5 py-3 font-medium">{c}</th>
                ))}
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {shown.map((r) => (
                <tr key={r.id} className="hover:bg-surface/60">
                  <td className="px-5 py-3.5">
                    <Link href={`${base}/${r.id}`} className="font-medium hover:text-brand-blue">{r.title}</Link>
                    {r.sub && <p className="text-xs text-muted">{r.sub}</p>}
                  </td>
                  <td className="px-5 py-3.5 text-muted">{r.meta}</td>
                  <td className="px-5 py-3.5"><StatusPill status={r.status} /></td>
                  <td className="px-5 py-3.5 text-muted">{timeAgo(r.updated_at)}</td>
                  <td className="px-5 py-3.5 text-right">
                    <Link href={`${base}/${r.id}`} aria-label={`Edit ${r.title}`} className="text-muted hover:text-brand-blue"><Pencil className="ml-auto size-4" /></Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Empty>Nothing here yet. Until you publish items, the website shows placeholder content.</Empty>
      )}
    </>
  );
}
