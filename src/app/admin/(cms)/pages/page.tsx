import Link from "next/link";
import { Pencil } from "lucide-react";
import { PageHeader, StatusPill } from "@/components/admin/ui";
import { requireStaff, timeAgo } from "@/lib/admin";
import { PAGE_REGISTRY } from "@/lib/page-registry";

export default async function AdminPages() {
  const { db } = await requireStaff(["admin", "operations"]);
  const { data } = await db.from("pages").select("path,status,updated_at");
  const edits = new Map((data ?? []).map((r) => [r.path, r]));
  const groups = [...new Set(PAGE_REGISTRY.map((p) => p.group))];
  return (
    <>
      <PageHeader title="Pages" intro="Edit each page's headline, intro, hero image and search listing. Pages without edits use the designed copy." />
      {groups.map((g) => (
        <section key={g} className="overflow-x-auto rounded-2xl border border-line bg-white">
          <h2 className="border-b border-line px-5 py-3 text-sm font-semibold">{g}</h2>
          <table className="w-full min-w-[560px] text-sm">
            <tbody className="divide-y divide-line">
              {PAGE_REGISTRY.filter((p) => p.group === g).map((p) => {
                const e = edits.get(p.path);
                return (
                  <tr key={p.path} className="hover:bg-surface/60">
                    <td className="px-5 py-3.5">
                      <Link href={`/admin/pages/edit?path=${encodeURIComponent(p.path)}`} className="font-medium hover:text-brand-blue">{p.name}</Link>
                      <p className="text-xs text-muted">{p.path}</p>
                    </td>
                    <td className="px-5 py-3.5">{e ? <StatusPill status={e.status} /> : <span className="text-xs text-muted">Designed copy</span>}</td>
                    <td className="px-5 py-3.5 text-muted">{e ? timeAgo(e.updated_at) : ""}</td>
                    <td className="px-5 py-3.5 text-right">
                      <Link href={`/admin/pages/edit?path=${encodeURIComponent(p.path)}`} aria-label={`Edit ${p.name}`} className="text-muted hover:text-brand-blue"><Pencil className="ml-auto size-4" /></Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      ))}
    </>
  );
}
