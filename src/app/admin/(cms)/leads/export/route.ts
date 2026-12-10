import { getStaff, serverClient } from "@/lib/supabase/server";

const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export async function GET() {
  const staff = await getStaff();
  if (!staff || !["admin", "sales"].includes(staff.role)) return new Response("Forbidden", { status: 403 });
  const db = await serverClient();
  const { data } = await db.from("leads").select("*").order("created_at", { ascending: false });
  const cols = ["created_at", "kind", "full_name", "email", "phone", "organisation", "interest", "status", "source_page", "message", "notes"];
  const csv = [cols.join(","), ...(data ?? []).map((r) => cols.map((c) => esc((r as Record<string, unknown>)[c])).join(","))].join("\n");
  return new Response(csv, {
    headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="momentum-leads.csv"` },
  });
}
