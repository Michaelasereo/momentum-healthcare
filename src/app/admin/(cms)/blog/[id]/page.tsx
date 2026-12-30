import { notFound } from "next/navigation";
import { savePost } from "@/app/admin/content-actions";
import { EditorShell } from "@/components/admin/EditorShell";
import { Card, Field, input } from "@/components/admin/ui";
import { RichEditor } from "@/components/admin/RichEditor";
import { requireStaff } from "@/lib/admin";
import { blocksToHtml } from "@/lib/rich-text";
import type { Block } from "@/lib/content";

const categories = ["Consulting", "Digital Health", "Medical Tourism", "Academy", "Products", "Digital Marketing"];

export default async function EditPost({ params, searchParams }: PageProps<"/admin/blog/[id]">) {
  const { db, staff } = await requireStaff(["admin", "operations"]);
  const { id } = await params;
  const saved = (await searchParams).saved === "1";
  const isNew = id === "new";
  const { data: p } = isNew ? { data: null } : await db.from("posts").select("*").eq("id", id).single();
  if (!isNew && !p) notFound();
  const cover = p?.cover_image ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/${p.cover_image}` : null;

  return (
    <EditorShell
      type="blog"
      typeLabel="Blog"
      id={p?.id}
      title={p?.title ?? "New blog post"}
      saved={saved}
      action={savePost}
      status={p?.status}
      publishedAt={p?.published_at}
      viewHref={p ? `/blog/${p.slug}` : undefined}
      side={
        <>
          <Card title="Category">
            <div className="flex flex-col gap-4">
              <Field label="Category">
                <select name="category" defaultValue={p?.category ?? ""} className={input}>
                  <option value="">Choose…</option>
                  {categories.map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
              <Field label="Author"><input name="author_name" defaultValue={p?.author_name ?? staff.name} className={input} /></Field>
              <Field label="Read time (minutes)"><input name="read_minutes" type="number" min={1} defaultValue={p?.read_minutes ?? 5} className={input} /></Field>
            </div>
          </Card>
          <Card title="Search and sharing">
            <div className="flex flex-col gap-4">
              <Field label="URL slug" hint="Leave empty to create it from the title."><input name="slug" defaultValue={p?.slug ?? ""} className={input} /></Field>
              <Field label="SEO title"><input name="seo_title" defaultValue={p?.seo_title ?? ""} className={input} /></Field>
              <Field label="Meta description" hint="Up to 160 characters."><textarea name="seo_description" maxLength={160} rows={3} defaultValue={p?.seo_description ?? ""} className={input} /></Field>
            </div>
          </Card>
        </>
      }
    >
      <Card>
        <div className="flex flex-col gap-5">
          <Field label="Cover image" hint="Upload 2400 × 1500 px (16:10). Lists show the full image; the article header crops top and bottom to a wide banner, so keep the subject in the middle. JPG or WebP, max 4 MB. Upload a new file to replace the current one.">
            {cover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={cover} alt="" className="aspect-[16/7] w-full rounded-xl object-cover" />
            )}
            <input name="cover_file" type="file" accept="image/*" className={input} />
          </Field>
          <Field label="Image description (alt text)"><input name="cover_alt" defaultValue={p?.cover_alt ?? ""} className={input} /></Field>
          <Field label="Title"><input name="title" required defaultValue={p?.title ?? ""} className={`${input} text-lg font-semibold`} /></Field>
          <Field label="Summary" hint="Appears on the blog listing and in search results."><textarea name="excerpt" rows={2} defaultValue={p?.excerpt ?? ""} className={input} /></Field>
          <div className="flex flex-col gap-1.5 text-sm font-medium">
            <span>Article</span>
            <RichEditor name="body_html" initialHtml={blocksToHtml(p?.body as Block[] | undefined)} />
            <span className="text-xs font-normal text-muted">Use Heading for sections; they appear in the article&apos;s &ldquo;On this page&rdquo; list.</span>
          </div>
        </div>
      </Card>
    </EditorShell>
  );
}
