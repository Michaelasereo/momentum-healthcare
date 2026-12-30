import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { deleteTeamMember, saveTeamMember } from "@/app/admin/content-actions";
import { Card, Empty, Field, PageHeader, input } from "@/components/admin/ui";
import { requireStaff } from "@/lib/admin";

const PHOTO_HINT = "Portrait photo, 4:5 ratio. Upload at least 800 × 1000 px (JPG or PNG, max 4 MB), face centred.";
const storage = (path: string) => `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/${path}`;

type Member = { id: string; name: string; role: string | null; photo_path: string | null; photo_alt: string | null; linkedin: string | null; sort_order: number; published: boolean };

function MemberFields({ m }: { m?: Member }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Field label="Full name"><input name="name" required defaultValue={m?.name ?? ""} className={input} /></Field>
      <Field label="Job title or department"><input name="role" defaultValue={m?.role ?? ""} className={input} /></Field>
      <Field label="LinkedIn profile link" hint="Optional. e.g. linkedin.com/in/name"><input name="linkedin" defaultValue={m?.linkedin ?? ""} className={input} /></Field>
      <Field label="Order" hint="Lower numbers show first."><input name="sort_order" type="number" defaultValue={m?.sort_order ?? 0} className={input} /></Field>
      <Field label="Photo" hint={PHOTO_HINT}><input name="cover_file" type="file" accept="image/*" className={input} /></Field>
      <Field label="Photo description (alt text)" hint="e.g. Portrait of Ada Okafor"><input name="cover_alt" defaultValue={m?.photo_alt ?? ""} className={input} /></Field>
    </div>
  );
}

export default async function TeamAdmin({ searchParams }: PageProps<"/admin/team">) {
  const { db } = await requireStaff(["admin", "operations"]);
  const saved = (await searchParams).saved;
  const { data, error } = await db.from("team_members").select("*").order("sort_order").order("created_at");
  const members = (data ?? []) as Member[];

  return (
    <>
      <PageHeader title="Team" intro="People shown on the Our Team page and the About page (first four).">
        <Link href="/about/team" target="_blank" className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium hover:border-brand-blue">View page</Link>
      </PageHeader>
      {saved && (
        <p className="flex items-center gap-2 rounded-xl bg-tint-green px-4 py-3 text-sm font-medium text-[#047a3c]">
          <CheckCircle2 className="size-4" /> Team member {saved}. The website is updated.
        </p>
      )}
      {error && (
        <p className="rounded-xl bg-tint-red px-4 py-3 text-sm text-[#b42318]">
          The team table isn&apos;t set up yet. Run <code>supabase/migrations/0003_team.sql</code> in the Supabase SQL Editor, then reload this page.
        </p>
      )}
      <p className="text-sm text-muted">
        To change the large image at the top of the Our Team page, go to <Link href="/admin/pages/edit?path=%2Fabout%2Fteam" className="font-medium text-brand-blue underline">Pages → Our Team</Link>.
      </p>

      <Card title="Add a team member">
        <form action={saveTeamMember} className="flex flex-col gap-4">
          <MemberFields />
          <button className="self-start rounded-full bg-brand-blue px-6 py-2.5 text-sm font-medium text-white hover:bg-[#023d8c]">Add to team</button>
        </form>
      </Card>

      <Card title={`Current team (${members.length})`}>
        {members.length === 0 ? (
          <Empty>No team members yet. The website shows placeholder cards until you add the first one.</Empty>
        ) : (
          <ul className="flex flex-col divide-y divide-line">
            {members.map((m) => (
              <li key={m.id} className="py-5 first:pt-0 last:pb-0">
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center gap-4">
                    {m.photo_path ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={storage(m.photo_path)} alt="" className="size-14 shrink-0 rounded-xl object-cover" />
                    ) : (
                      <span className="size-14 shrink-0 rounded-xl bg-surface" />
                    )}
                    <span className="flex-1">
                      <span className="block font-medium">{m.name}</span>
                      <span className="block text-sm text-muted">{m.role}{m.published ? "" : " · Hidden"}</span>
                    </span>
                    <span className="text-sm font-medium text-brand-blue group-open:hidden">Edit</span>
                    <span className="hidden text-sm font-medium text-muted group-open:inline">Close</span>
                  </summary>
                  <form action={saveTeamMember} className="mt-5 flex flex-col gap-4">
                    <input type="hidden" name="id" value={m.id} />
                    <MemberFields m={m} />
                    <div className="flex flex-wrap gap-5 text-sm">
                      <label className="flex items-center gap-2">
                        <input type="hidden" name="published" value="off" />
                        <input type="checkbox" name="published" value="on" defaultChecked={m.published} className="accent-brand-blue" /> Show on website
                      </label>
                      {m.photo_path && (
                        <label className="flex items-center gap-2"><input type="checkbox" name="remove_photo" className="accent-brand-blue" /> Remove photo</label>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <button className="rounded-full bg-brand-blue px-6 py-2.5 text-sm font-medium text-white hover:bg-[#023d8c]">Save changes</button>
                      <button formAction={deleteTeamMember} className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-[#b42318] hover:border-[#b42318]">
                        Remove from team
                      </button>
                    </div>
                  </form>
                </details>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
