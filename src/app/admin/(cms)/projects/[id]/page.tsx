import { notFound } from "next/navigation";
import { saveProject } from "@/app/admin/content-actions";
import { EditorShell } from "@/components/admin/EditorShell";
import { Card, Field, input } from "@/components/admin/ui";
import { requireStaff } from "@/lib/admin";
import { services } from "@/lib/site";

const storyHeadings = ["The challenge", "Our approach", "What we delivered", "The outcome"];

export default async function EditProject({ params, searchParams }: PageProps<"/admin/projects/[id]">) {
  const { db } = await requireStaff(["admin", "operations"]);
  const { id } = await params;
  const saved = (await searchParams).saved === "1";
  const isNew = id === "new";
  const { data: p } = isNew ? { data: null } : await db.from("projects").select("*").eq("id", id).single();
  if (!isNew && !p) notFound();
  const story = (p?.body ?? []) as { heading: string; body: string }[];
  const outcomes = (p?.outcomes ?? []) as { value: string; label: string }[];

  return (
    <EditorShell
      type="projects"
      typeLabel="Projects"
      id={p?.id}
      title={p?.title ?? "New project"}
      saved={saved}
      action={saveProject}
      status={p?.status}
      publishedAt={p?.published_at}
      viewHref={p ? `/projects/${p.slug}` : undefined}
      side={
        <Card title="Details">
          <div className="flex flex-col gap-4">
            <Field label="Service">
              <select name="service" defaultValue={p?.service ?? ""} className={input}>
                <option value="">Choose…</option>
                {services.map((s) => <option key={s.slug}>{s.title}</option>)}
              </select>
            </Field>
            <Field label="Client" hint="Only name the client with their approval."><input name="client_name" defaultValue={p?.client_name ?? ""} className={input} /></Field>
            <Field label="URL slug"><input name="slug" defaultValue={p?.slug ?? ""} className={input} /></Field>
          </div>
        </Card>
      }
    >
      <Card>
        <div className="flex flex-col gap-5">
          <Field label="Cover image" hint="Upload 2400 × 1500 px (16:10). Lists show the full image; the project page crops top and bottom to a wide banner, so keep the subject in the middle. JPG or WebP, max 4 MB."><input name="cover_file" type="file" accept="image/*" className={input} /></Field>
          <Field label="Image description (alt text)"><input name="cover_alt" defaultValue={p?.cover_alt ?? ""} className={input} /></Field>
          <Field label="Title" hint="Project name and the outcome it delivered."><input name="title" required defaultValue={p?.title ?? ""} className={`${input} text-lg font-semibold`} /></Field>
          <Field label="Summary"><textarea name="summary" rows={2} defaultValue={p?.summary ?? ""} className={input} /></Field>
          {storyHeadings.map((h, i) => (
            <Field key={h} label={h}>
              <textarea name={`story_${i}`} rows={4} defaultValue={story.find((x) => x.heading === h)?.body ?? ""} className={input} />
            </Field>
          ))}
        </div>
      </Card>
      <Card title="Results">
        <div className="grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col gap-2">
              <input name={`result_value_${i}`} placeholder="e.g. 40%" defaultValue={outcomes[i]?.value ?? ""} className={input} />
              <input name={`result_label_${i}`} placeholder="What it measures" defaultValue={outcomes[i]?.label ?? ""} className={input} />
            </div>
          ))}
        </div>
      </Card>
    </EditorShell>
  );
}
