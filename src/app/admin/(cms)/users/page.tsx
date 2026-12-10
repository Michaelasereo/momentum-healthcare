import { inviteUser, updateUser } from "@/app/admin/admin-actions";
import { Card, Field, PageHeader, input } from "@/components/admin/ui";
import { requireStaff } from "@/lib/admin";

const roles = [
  { key: "admin", label: "Admin", desc: "Everything, including users and settings." },
  { key: "operations", label: "Operations", desc: "Blog, projects, reports, careers and media. No leads or users." },
  { key: "sales", label: "Sales", desc: "Leads only." },
];

export default async function Users({ searchParams }: PageProps<"/admin/users">) {
  const { db, staff } = await requireStaff(["admin"]);
  const sp = await searchParams;
  const { data } = await db.from("staff").select("*").order("created_at");
  return (
    <>
      <PageHeader title="Users and roles" intro="Invite staff and choose what each person can manage." />
      {sp.invited && <p className="rounded-xl bg-tint-green px-4 py-3 text-sm font-medium text-[#047a3c]">Invitation sent. They will get an email to set their password.</p>}
      {sp.error && <p className="rounded-xl bg-tint-red px-4 py-3 text-sm font-medium text-brand-red">{String(sp.error)}</p>}
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card title="Team">
          <ul className="divide-y divide-line">
            {(data ?? []).map((u) => (
              <li key={u.id} className="flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-medium">{u.full_name} {u.id === staff.id && <span className="text-xs text-muted">(you)</span>}</p>
                  <p className="text-xs capitalize text-muted">{u.role} · {u.active ? "Active" : "Deactivated"}</p>
                </div>
                {u.id !== staff.id && (
                  <form action={updateUser} className="flex gap-2">
                    <input type="hidden" name="id" value={u.id} />
                    <select name="role" defaultValue={u.role} className={`${input} py-2`}>
                      {roles.map((r) => <option key={r.key} value={r.key}>{r.label}</option>)}
                    </select>
                    <select name="active" defaultValue={String(u.active)} className={`${input} py-2`}>
                      <option value="true">Active</option>
                      <option value="false">Deactivated</option>
                    </select>
                    <button className="rounded-lg border border-line px-3 text-sm font-medium hover:border-brand-blue">Save</button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        </Card>
        <div className="flex flex-col gap-6">
          <Card title="Invite a user">
            <form action={inviteUser} className="flex flex-col gap-4">
              <Field label="Full name"><input name="full_name" required className={input} /></Field>
              <Field label="Email"><input name="email" type="email" required className={input} /></Field>
              <Field label="Role">
                <select name="role" defaultValue="operations" className={input}>
                  {roles.map((r) => <option key={r.key} value={r.key}>{r.label}</option>)}
                </select>
              </Field>
              <button className="rounded-full bg-brand-blue py-2.5 text-sm font-medium text-white">Send invitation</button>
            </form>
          </Card>
          <Card title="What each role can do">
            <ul className="flex flex-col gap-3 text-sm">
              {roles.map((r) => <li key={r.key}><span className="font-semibold">{r.label}:</span> <span className="text-muted">{r.desc}</span></li>)}
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}
