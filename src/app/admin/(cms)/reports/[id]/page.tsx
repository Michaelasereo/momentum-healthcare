import { notFound } from "next/navigation";
import { saveReport } from "@/app/admin/content-actions";
import { EditorShell } from "@/components/admin/EditorShell";
import { Card, Field, input } from "@/components/admin/ui";
import { requireStaff } from "@/lib/admin";

const types = ["Industry report", "Guide", "Research brief", "Product brochure", "Whitepaper"];

export default async function EditReport({ params, searchParams }: PageProps<"/admin/reports/[id]">) {
  const { db } = await requireStaff(["admin", "operations"]);
  const { id } = await params;
  const saved = (await searchParams).saved === "1";
  const isNew = id === "new";
  const { data: r } = isNew ? { data: null } : await db.from("reports").select("*").eq("id", id).single();
  if (!isNew && !r) notFound();
  return (
    <EditorShell
      type="reports"
      typeLabel="Reports"
      id={r?.id}
      title={r?.title ?? "New report"}
      saved={saved}
      action={saveReport}
      status={r?.status}
      publishedAt={r?.published_at}
      viewHref={r ? `/reports/${r.slug}` : undefined}
      side={
        <Card title="Details">
          <div className="flex flex-col gap-4">
            <Field label="Type">
              <select name="category" defaultValue={r?.category ?? ""} className={input}>
                <option value="">Choose…</option>
                {types.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Number of pages"><input name="pages" type="number" min={1} defaultValue={r?.pages ?? ""} className={input} /></Field>
            <Field label="URL slug"><input name="slug" defaultValue={r?.slug ?? ""} className={input} /></Field>
          </div>
        </Card>
      }
    >
      <Card>
        <div className="flex flex-col gap-5">
          <Field label="Title"><input name="title" required defaultValue={r?.title ?? ""} className={`${input} text-lg font-semibold`} /></Field>
          <Field label="Abstract" hint="What it covers, who it is for and what readers will learn."><textarea name="summary" rows={4} defaultValue={r?.summary ?? ""} className={input} /></Field>
          <Field label="PDF file" hint={r?.file_path ? `Current file: ${r.file_path}. Upload a new one to replace it. Max 4 MB.` : "Max 4 MB."}>
            <input name="pdf" type="file" accept="application/pdf" className={input} />
          </Field>
        </div>
      </Card>
    </EditorShell>
  );
}
