import { notFound } from "next/navigation";
import { saveJob } from "@/app/admin/content-actions";
import { EditorShell } from "@/components/admin/EditorShell";
import { Card, Field, input } from "@/components/admin/ui";
import { requireStaff } from "@/lib/admin";

type JobBody = { mode?: string; apply_url?: string; duties?: string[]; requirements?: string[]; benefits?: string[] };

export default async function EditJob({ params, searchParams }: PageProps<"/admin/careers/[id]">) {
  const { db } = await requireStaff(["admin", "operations"]);
  const { id } = await params;
  const saved = (await searchParams).saved === "1";
  const isNew = id === "new";
  const { data: j } = isNew ? { data: null } : await db.from("jobs").select("*").eq("id", id).single();
  if (!isNew && !j) notFound();
  const b = (j?.body ?? {}) as JobBody;
  return (
    <EditorShell
      type="careers"
      typeLabel="Careers"
      id={j?.id}
      title={j?.title ?? "New role"}
      saved={saved}
      action={saveJob}
      status={j?.status}
      publishedAt={j?.published_at}
      viewHref={j?.is_momentum_role ? `/careers/${j.slug}` : "/careers/other-companies"}
      side={
        <Card title="Role details">
          <div className="flex flex-col gap-4">
            <Field label="Who is hiring?">
              <select name="is_momentum_role" defaultValue={j?.is_momentum_role === false ? "false" : "true"} className={input}>
                <option value="true">Momentum Healthcare</option>
                <option value="false">Another employer</option>
              </select>
            </Field>
            <Field label="Employer name" hint="Only for other employers."><input name="company" defaultValue={j?.is_momentum_role === false ? j.company : ""} className={input} /></Field>
            <Field label="Apply link" hint="Only for other employers."><input name="apply_url" type="url" defaultValue={b.apply_url ?? ""} className={input} /></Field>
            <Field label="Team or category"><input name="department" defaultValue={j?.department ?? ""} placeholder="Consulting, Clinical, Pharmacy…" className={input} /></Field>
            <Field label="Location"><input name="location" defaultValue={j?.location ?? ""} className={input} /></Field>
            <Field label="Work mode">
              <select name="mode" defaultValue={b.mode ?? "On-site"} className={input}>
                {["On-site", "Hybrid", "Remote"].map((m) => <option key={m}>{m}</option>)}
              </select>
            </Field>
            <Field label="Contract">
              <select name="work_type" defaultValue={j?.work_type ?? "Full-time"} className={input}>
                {["Full-time", "Part-time", "Contract", "Internship"].map((m) => <option key={m}>{m}</option>)}
              </select>
            </Field>
            <Field label="Closing date"><input name="closes_on" type="date" defaultValue={j?.closes_on ?? ""} className={input} /></Field>
            <Field label="URL slug"><input name="slug" defaultValue={j?.slug ?? ""} className={input} /></Field>
          </div>
        </Card>
      }
    >
      <Card>
        <div className="flex flex-col gap-5">
          <Field label="Job title"><input name="title" required defaultValue={j?.title ?? ""} className={`${input} text-lg font-semibold`} /></Field>
          <Field label="About the role"><textarea name="summary" rows={4} defaultValue={j?.summary ?? ""} className={input} /></Field>
          <Field label="What you will do" hint="One item per line."><textarea name="duties" rows={5} defaultValue={(b.duties ?? []).join("\n")} className={input} /></Field>
          <Field label="What we are looking for" hint="One item per line."><textarea name="requirements" rows={5} defaultValue={(b.requirements ?? []).join("\n")} className={input} /></Field>
          <Field label="What we offer" hint="One item per line."><textarea name="benefits" rows={4} defaultValue={(b.benefits ?? []).join("\n")} className={input} /></Field>
        </div>
      </Card>
    </EditorShell>
  );
}
