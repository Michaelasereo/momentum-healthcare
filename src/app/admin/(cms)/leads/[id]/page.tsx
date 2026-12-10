import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { updateLead } from "@/app/admin/admin-actions";
import { Card, Field, PageHeader, StatusPill, ZohoPill, input } from "@/components/admin/ui";
import { requireStaff, timeAgo } from "@/lib/admin";

export default async function LeadDetail({ params, searchParams }: PageProps<"/admin/leads/[id]">) {
  const { db } = await requireStaff(["admin", "sales"]);
  const { id } = await params;
  const saved = (await searchParams).saved === "1";
  const { data: l } = await db.from("leads").select("*").eq("id", id).single();
  if (!l) notFound();
  const rows = [
    ["Email", <a key="e" href={`mailto:${l.email}`} className="text-brand-blue">{l.email}</a>],
    ["Phone", l.phone ? <a key="p" href={`tel:${l.phone}`} className="text-brand-blue">{l.phone}</a> : "—"],
    ["Organisation", l.organisation ?? "—"],
    ["Interest", l.interest ?? "—"],
    ["From page", l.source_page ?? "—"],
    ["Received", timeAgo(l.created_at)],
  ] as const;
  return (
    <>
      <PageHeader title={l.full_name} crumbs={[{ label: "Leads", href: "/admin/leads" }, { label: l.full_name }]}>
        <ZohoPill status={l.zoho_status} />
        <StatusPill status={l.status} />
        {process.env.NEXT_PUBLIC_ZOHO_CRM_URL && (
          <a href={process.env.NEXT_PUBLIC_ZOHO_CRM_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium hover:border-brand-blue">Open Zoho</a>
        )}
      </PageHeader>
      {saved && <p className="flex items-center gap-2 rounded-xl bg-tint-green px-4 py-3 text-sm font-medium text-[#047a3c]"><CheckCircle2 className="size-4" /> Lead updated.</p>}
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card title={l.kind === "demo" ? "Demo request" : "Enquiry"}>
          <dl className="grid gap-4 sm:grid-cols-2">
            {rows.map(([k, v]) => (
              <div key={k}><dt className="text-xs text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
          {l.message && <p className="mt-6 whitespace-pre-line rounded-xl bg-surface p-4 text-sm leading-relaxed">{l.message}</p>}
        </Card>
        <Card title="Follow-up">
          <form action={updateLead} className="flex flex-col gap-4">
            <input type="hidden" name="id" value={l.id} />
            <Field label="Status">
              <select name="status" defaultValue={l.status} className={input}>
                {["new", "contacted", "qualified", "won", "lost"].map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}
              </select>
            </Field>
            <Field label="Notes"><textarea name="notes" rows={6} defaultValue={l.notes ?? ""} className={input} /></Field>
            <button className="rounded-full bg-brand-blue py-2.5 text-sm font-medium text-white">Save</button>
          </form>
        </Card>
      </div>
    </>
  );
}
