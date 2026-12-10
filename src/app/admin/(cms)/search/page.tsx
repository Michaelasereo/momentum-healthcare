import Link from "next/link";
import { Empty, PageHeader } from "@/components/admin/ui";
import { requireStaff } from "@/lib/admin";
import { PAGE_REGISTRY } from "@/lib/page-registry";

type Hit = { href: string; title: string; meta: string };

export default async function Search({ searchParams }: PageProps<"/admin/search">) {
  const { db, staff } = await requireStaff();
  const q = String((await searchParams).q ?? "").trim().slice(0, 80);
  const like = `%${q.replace(/[%_,()\\]/g, " ")}%`;
  const content = staff.role === "admin" || staff.role === "operations";
  const leadsOk = staff.role === "admin" || staff.role === "sales";
  const none = Promise.resolve({ data: [] as Record<string, string>[] });

  const groups: { label: string; hits: Hit[] }[] = [];
  if (q.length >= 2) {
    const [posts, projects, reports, jobs, media, leads] = await Promise.all([
      content ? db.from("posts").select("id,title,status").ilike("title", like).limit(10) : none,
      content ? db.from("projects").select("id,title,status").ilike("title", like).limit(10) : none,
      content ? db.from("reports").select("id,title,status").ilike("title", like).limit(10) : none,
      content ? db.from("jobs").select("id,title,company,status").or(`title.ilike.${like},company.ilike.${like}`).limit(10) : none,
      content ? db.from("media").select("id,path,alt,folder").or(`alt.ilike.${like},path.ilike.${like}`).limit(10) : none,
      leadsOk ? db.from("leads").select("id,full_name,email,organisation").or(`full_name.ilike.${like},email.ilike.${like},organisation.ilike.${like}`).limit(10) : none,
    ]);
    const rows = (r: { data: unknown }) => (r.data ?? []) as Record<string, string>[];
    const ql = q.toLowerCase();
    if (content)
      groups.push(
        { label: "Pages", hits: PAGE_REGISTRY.filter((p) => p.name.toLowerCase().includes(ql) || p.path.includes(ql)).slice(0, 10).map((p) => ({ href: `/admin/pages/edit?path=${encodeURIComponent(p.path)}`, title: p.name, meta: p.path })) },
        { label: "Blog", hits: rows(posts).map((r) => ({ href: `/admin/blog/${r.id}`, title: r.title, meta: r.status })) },
        { label: "Projects", hits: rows(projects).map((r) => ({ href: `/admin/projects/${r.id}`, title: r.title, meta: r.status })) },
        { label: "Reports", hits: rows(reports).map((r) => ({ href: `/admin/reports/${r.id}`, title: r.title, meta: r.status })) },
        { label: "Careers", hits: rows(jobs).map((r) => ({ href: `/admin/careers/${r.id}`, title: r.title, meta: `${r.company} · ${r.status}` })) },
        { label: "Media", hits: rows(media).map((r) => ({ href: "/admin/media", title: r.alt || r.path.split("/").pop() || r.path, meta: r.folder ?? "library" })) },
      );
    if (leadsOk) groups.push({ label: "Leads", hits: rows(leads).map((r) => ({ href: `/admin/leads/${r.id}`, title: r.full_name, meta: r.organisation || r.email })) });
  }
  const found = groups.filter((g) => g.hits.length);

  return (
    <>
      <PageHeader title={q ? `Results for “${q}”` : "Search"} />
      {q.length < 2 ? (
        <Empty>Type at least two letters in the search box.</Empty>
      ) : found.length ? (
        found.map((g) => (
          <section key={g.label} className="overflow-hidden rounded-2xl border border-line bg-white">
            <h2 className="border-b border-line px-5 py-3 text-sm font-semibold">{g.label} <span className="font-normal text-muted">({g.hits.length})</span></h2>
            <ul className="divide-y divide-line">
              {g.hits.map((h) => (
                <li key={h.href + h.title}>
                  <Link href={h.href} className="flex items-center justify-between gap-4 px-5 py-3 text-sm hover:bg-surface/60">
                    <span className="font-medium">{h.title}</span>
                    <span className="text-xs capitalize text-muted">{h.meta}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))
      ) : (
        <Empty>Nothing matches “{q}”. Try a shorter word.</Empty>
      )}
    </>
  );
}
