import { ContentList } from "@/components/admin/ContentList";
import { requireStaff } from "@/lib/admin";

export default async function AdminBlog({ searchParams }: PageProps<"/admin/blog">) {
  const { db } = await requireStaff(["admin", "operations"]);
  const tab = String((await searchParams).tab ?? "all");
  const { data } = await db.from("posts").select("id,title,slug,category,status,updated_at").order("updated_at", { ascending: false });
  return (
    <ContentList
      title="Blog"
      intro="Write, schedule and publish articles."
      base="/admin/blog"
      newLabel="New post"
      tab={tab}
      rows={(data ?? []).map((p) => ({ id: p.id, title: p.title, sub: `/blog/${p.slug}`, meta: p.category, status: p.status, updated_at: p.updated_at }))}
    />
  );
}
