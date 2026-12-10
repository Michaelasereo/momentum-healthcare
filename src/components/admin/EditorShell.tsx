import { CheckCircle2 } from "lucide-react";
import { deleteItem } from "@/app/admin/content-actions";
import { Card, Field, PageHeader, input } from "./ui";

/** Two-column editor: main fields left, publishing panel right. */
export function EditorShell({
  type,
  typeLabel,
  id,
  title,
  saved,
  action,
  status,
  publishedAt,
  viewHref,
  children,
  side,
}: {
  type: "blog" | "projects" | "reports" | "careers";
  typeLabel: string;
  id?: string;
  title: string;
  saved?: boolean;
  action: (f: FormData) => Promise<void>;
  status?: string;
  publishedAt?: string | null;
  viewHref?: string;
  children: React.ReactNode;
  side?: React.ReactNode;
}) {
  return (
    <>
      <PageHeader title={title} crumbs={[{ label: typeLabel, href: `/admin/${type}` }, { label: id ? "Edit" : "New" }]}>
        {viewHref && status === "published" && (
          <a href={viewHref} target="_blank" className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium hover:border-brand-blue">
            View on site
          </a>
        )}
      </PageHeader>
      {saved && (
        <p className="flex items-center gap-2 rounded-xl bg-tint-green px-4 py-3 text-sm font-medium text-[#047a3c]" role="status">
          <CheckCircle2 className="size-4" /> Saved. Published changes appear on the website straight away.
        </p>
      )}
      <form action={action} className="grid gap-6 xl:grid-cols-[1fr_340px]">
        {id && <input type="hidden" name="id" value={id} />}
        <div className="flex flex-col gap-6">{children}</div>
        <div className="flex flex-col gap-6">
          <Card title="Publishing">
            <div className="flex flex-col gap-4">
              <Field label="Status">
                <select name="status" defaultValue={status ?? "draft"} className={input}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="archived">Archived</option>
                </select>
              </Field>
              <Field label="Publish date" hint="Leave empty to use the time you publish.">
                <input type="datetime-local" name="published_at" defaultValue={publishedAt ? publishedAt.slice(0, 16) : ""} className={input} />
              </Field>
              <button className="rounded-full bg-brand-blue py-2.5 text-sm font-medium text-white hover:bg-[#023d8c]">Save</button>
            </div>
          </Card>
          {side}
        </div>
      </form>
      {id && (
        <form action={deleteItem} className="self-start">
          <input type="hidden" name="type" value={type} />
          <input type="hidden" name="id" value={id} />
          <button className="text-sm font-medium text-brand-red hover:underline">Delete this {typeLabel.toLowerCase().replace(/s$/, "")}</button>
        </form>
      )}
    </>
  );
}
