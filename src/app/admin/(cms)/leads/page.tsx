import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";
import { Empty, PageHeader, StatCard, StatusPill, Tabs, ZohoPill } from "@/components/admin/ui";
import { requireStaff, timeAgo } from "@/lib/admin";

const typeOf = (kind: string, interest?: string | null) =>
  kind === "demo" ? "Demo request" : interest?.startsWith("Report download") ? "Report download" : "Enquiry";

export default async function Leads({ searchParams }: PageProps<"/admin/leads">) {
  const { db } = await requireStaff(["admin", "sales"]);
  const tab = String((await searchParams).tab ?? "all");
  const [{ data }, { count: subs }] = await Promise.all([
    db.from("leads").select("*").order("created_at", { ascending: false }).limit(500),
    db.from("newsletter_subscribers").select("email", { count: "exact", head: true }),
  ]);
  const leads = data ?? [];
  const weekAgo = Date.now() - 7 * 864e5;
  const filtered = leads.filter((l) =>
    tab === "all" ? true : tab === "demo" ? l.kind === "demo" : tab === "reports" ? l.interest?.startsWith("Report download") : l.kind === "contact" && !l.interest?.startsWith("Report download"),
  );
  return (
    <>
      <PageHeader title="Leads" intro="Every form on the website lands here.">
        {process.env.NEXT_PUBLIC_ZOHO_CRM_URL && (
          <a href={process.env.NEXT_PUBLIC_ZOHO_CRM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium hover:border-brand-blue">
            <ExternalLink className="size-4" /> Open Zoho
          </a>
        )}
        <a href="/admin/leads/export" className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium hover:border-brand-blue">
          <Download className="size-4" /> Export CSV
        </a>
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard color="blue" label="This week" value={leads.filter((l) => new Date(l.created_at).getTime() > weekAgo).length} />
        <StatCard color="green" label="Demo requests" value={leads.filter((l) => l.kind === "demo").length} />
        <StatCard color="red" label="New, not contacted" value={leads.filter((l) => l.status === "new").length} />
        <StatCard color="amber" label="Newsletter sign-ups" value={subs ?? 0} />
      </div>
      <Tabs
        base="/admin/leads"
        current={tab}
        tabs={[
          { key: "all", label: "All", count: leads.length },
          { key: "demo", label: "Demo requests", count: leads.filter((l) => l.kind === "demo").length },
          { key: "enquiries", label: "Enquiries" },
          { key: "reports", label: "Report downloads" },
        ]}
      />
      {filtered.length ? (
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="border-b border-line text-left text-xs uppercase tracking-[0.06em] text-muted">
              <tr>{["Contact", "Type", "Interest", "Status", "Zoho", "Received"].map((c) => <th key={c} className="px-5 py-3 font-medium">{c}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((l) => (
                <tr key={l.id} className="hover:bg-surface/60">
                  <td className="px-5 py-3.5">
                    <Link href={`/admin/leads/${l.id}`} className="font-medium hover:text-brand-blue">{l.full_name}</Link>
                    <p className="text-xs text-muted">{l.organisation ?? l.email}</p>
                  </td>
                  <td className="px-5 py-3.5 text-muted">{typeOf(l.kind, l.interest)}</td>
                  <td className="px-5 py-3.5 text-muted">{l.interest?.replace("Report download: ", "") ?? "General"}</td>
                  <td className="px-5 py-3.5"><StatusPill status={l.status} /></td>
                  <td className="px-5 py-3.5"><ZohoPill status={l.zoho_status} /></td>
                  <td className="px-5 py-3.5 text-muted">{timeAgo(l.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Empty>No leads in this view yet.</Empty>
      )}
    </>
  );
}
