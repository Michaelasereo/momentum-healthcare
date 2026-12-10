import { ContentList } from "@/components/admin/ContentList";
import { requireStaff } from "@/lib/admin";

export default async function AdminReports({ searchParams }: PageProps<"/admin/reports">) {
  const { db } = await requireStaff(["admin", "operations"]);
  const tab = String((await searchParams).tab ?? "all");
  const { data } = await db.from("reports").select("id,title,slug,category,file_path,status,updated_at").order("updated_at", { ascending: false });
  return (
    <ContentList
      title="Reports"
      intro="Downloadable reports, guides and brochures. Visitors leave their details before downloading."
      base="/admin/reports"
      newLabel="New report"
      tab={tab}
      columns={["Report", "Type", "Status", "Updated"]}
      rows={(data ?? []).map((r) => ({ id: r.id, title: r.title, sub: r.file_path ? "PDF attached" : "No file yet", meta: r.category, status: r.status, updated_at: r.updated_at }))}
    />
  );
}
