import Link from "next/link";
import { ContentList } from "@/components/admin/ContentList";
import { Card } from "@/components/admin/ui";
import { requireStaff, timeAgo } from "@/lib/admin";

export default async function AdminCareers({ searchParams }: PageProps<"/admin/careers">) {
  const { db } = await requireStaff(["admin", "operations"]);
  const tab = String((await searchParams).tab ?? "all");
  const [{ data }, { data: apps }] = await Promise.all([
    db.from("jobs").select("id,title,company,is_momentum_role,location,status,updated_at").order("updated_at", { ascending: false }),
    db.from("job_applications").select("id,full_name,email,cover_note,cv_path,created_at").order("created_at", { ascending: false }).limit(20),
  ]);
  const cvLinks = await Promise.all(
    (apps ?? []).map(async (a) => (a.cv_path ? (await db.storage.from("cvs").createSignedUrl(a.cv_path, 3600)).data?.signedUrl : null)),
  );
  return (
    <>
      <ContentList
        title="Careers"
        intro="Momentum roles and vacancies shared from partner employers."
        base="/admin/careers"
        newLabel="New role"
        tab={tab}
        columns={["Role", "Employer", "Status", "Updated"]}
        rows={(data ?? []).map((j) => ({ id: j.id, title: j.title, sub: j.location, meta: j.is_momentum_role ? "Momentum" : j.company, status: j.status, updated_at: j.updated_at }))}
      />
      <Card title="Applications and CVs" action={<span className="text-xs text-muted">CV links expire after 1 hour</span>}>
        {apps?.length ? (
          <ul className="divide-y divide-line text-sm">
            {apps.map((a, i) => (
              <li key={a.id} className="flex flex-col gap-1 py-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-medium">{a.full_name} <span className="font-normal text-muted">· {a.email}</span></p>
                  <p className="text-xs text-muted">{a.cover_note?.split("\n")[0]} · {timeAgo(a.created_at)}</p>
                </div>
                {cvLinks[i] && <Link href={cvLinks[i]!} target="_blank" className="font-medium text-brand-blue">Download CV</Link>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">No applications yet.</p>
        )}
      </Card>
    </>
  );
}
