import { ContentList } from "@/components/admin/ContentList";
import { requireStaff } from "@/lib/admin";

export default async function AdminProjects({ searchParams }: PageProps<"/admin/projects">) {
  const { db } = await requireStaff(["admin", "operations"]);
  const tab = String((await searchParams).tab ?? "all");
  const { data } = await db.from("projects").select("id,title,slug,service,client_name,status,updated_at").order("updated_at", { ascending: false });
  return (
    <ContentList
      title="Projects"
      intro="Case studies shown on the Projects page and on service pages."
      base="/admin/projects"
      newLabel="New project"
      tab={tab}
      columns={["Project", "Service", "Status", "Updated"]}
      rows={(data ?? []).map((p) => ({ id: p.id, title: p.title, sub: p.client_name, meta: p.service, status: p.status, updated_at: p.updated_at }))}
    />
  );
}
