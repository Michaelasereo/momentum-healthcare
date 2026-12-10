import Link from "next/link";
import { FileBarChart, Briefcase, ImagePlus, PenLine } from "lucide-react";
import { Card, Empty, LinkButton, PageHeader, StatCard, StatusPill } from "@/components/admin/ui";
import { requireStaff, timeAgo } from "@/lib/admin";

export default async function Dashboard() {
  const { staff, db } = await requireStaff();
  const content = staff.role !== "sales";
  const leadsAccess = staff.role !== "operations";
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString();

  const [leadsWeek, demos, published, cvs, recentLeads, drafts] = await Promise.all([
    leadsAccess ? db.from("leads").select("id", { count: "exact", head: true }).gte("created_at", weekAgo) : null,
    leadsAccess ? db.from("leads").select("id", { count: "exact", head: true }).eq("kind", "demo").gte("created_at", weekAgo) : null,
    content ? db.from("posts").select("id", { count: "exact", head: true }).eq("status", "published") : null,
    content ? db.from("job_applications").select("id", { count: "exact", head: true }) : null,
    leadsAccess ? db.from("leads").select("id,full_name,organisation,kind,interest,status,created_at").order("created_at", { ascending: false }).limit(5) : null,
    content ? db.from("posts").select("id,title,status,updated_at").neq("status", "published").order("updated_at", { ascending: false }).limit(4) : null,
  ]);

  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", timeZone: "Africa/Lagos" }).format(new Date()));
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <>
      <PageHeader title={`${greeting}, ${staff.name.split(" ")[0]}`} intro="Here is what is happening on the Momentum website this week.">
        <LinkButton href="/">View site</LinkButton>
        {content && <LinkButton href="/admin/blog/new" primary>+ New blog post</LinkButton>}
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {leadsAccess && <StatCard color="blue" label="New leads" value={leadsWeek?.count ?? 0} note="Last 7 days" />}
        {leadsAccess && <StatCard color="green" label="Demo requests" value={demos?.count ?? 0} note="Last 7 days" />}
        {content && <StatCard color="amber" label="Published posts" value={published?.count ?? 0} />}
        {content && <StatCard color="red" label="CV submissions" value={cvs?.count ?? 0} />}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        {leadsAccess && (
          <Card title="Recent leads" action={<Link href="/admin/leads" className="text-sm font-medium text-brand-blue">View all</Link>}>
            {recentLeads?.data?.length ? (
              <table className="w-full text-sm">
                <thead className="text-left text-xs uppercase tracking-[0.06em] text-muted">
                  <tr><th className="pb-3 font-medium">Name</th><th className="pb-3 font-medium">Type</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Received</th></tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {recentLeads.data.map((l) => (
                    <tr key={l.id}>
                      <td className="py-3"><Link href={`/admin/leads/${l.id}`} className="font-medium hover:text-brand-blue">{l.full_name}</Link><p className="text-xs text-muted">{l.organisation}</p></td>
                      <td className="py-3 text-muted">{l.kind === "demo" ? "Demo request" : l.interest ?? "Enquiry"}</td>
                      <td className="py-3"><StatusPill status={l.status} /></td>
                      <td className="py-3 text-muted">{timeAgo(l.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <Empty>No leads yet. Form submissions from the website will appear here.</Empty>
            )}
          </Card>
        )}

        {content && (
          <div className="flex flex-col gap-6">
            <Card title="Drafts and scheduled">
              {drafts?.data?.length ? (
                <ul className="flex flex-col gap-4">
                  {drafts.data.map((d) => (
                    <li key={d.id} className="flex flex-col gap-1.5">
                      <Link href={`/admin/blog/${d.id}`} className="font-medium hover:text-brand-blue">{d.title}</Link>
                      <span className="flex items-center gap-2 text-xs text-muted"><StatusPill status={d.status} /> edited {timeAgo(d.updated_at)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <Empty>No drafts.</Empty>
              )}
            </Card>
            <Card title="Quick actions">
              <ul className="flex flex-col gap-1">
                {[
                  { href: "/admin/blog/new", label: "Write a blog post", icon: PenLine },
                  { href: "/admin/media", label: "Upload images", icon: ImagePlus },
                  { href: "/admin/careers/new", label: "Post a job", icon: Briefcase },
                  { href: "/admin/reports/new", label: "Add a report", icon: FileBarChart },
                ].map(({ href, label, icon: Icon }) => (
                  <li key={href}>
                    <Link href={href} className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-surface">
                      <span className="grid size-8 place-items-center rounded-lg bg-tint-blue text-brand-blue"><Icon className="size-4" /></span>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        )}
      </div>
    </>
  );
}
