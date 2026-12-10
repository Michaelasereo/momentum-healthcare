import { redirect } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { getStaff, serverClient, type Role } from "@/lib/supabase/server";

export type Staff = NonNullable<Awaited<ReturnType<typeof getStaff>>>;

export const NAV_ACCESS = {
  dashboard: ["admin", "operations", "sales"],
  content: ["admin", "operations"],
  leads: ["admin", "sales"],
  admin: ["admin"],
} satisfies Record<string, Role[]>;

/** Ensures a signed-in staff member with one of the given roles; returns staff + db client. */
export async function requireStaff(roles: Role[] = ["admin", "operations", "sales"]) {
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");
  if (!roles.includes(staff.role)) redirect("/admin/denied");
  const db = await serverClient();
  return { staff, db };
}

/** Service-role client for admin-only operations (inviting users). Server only. */
export function serviceClient() {
  const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("SUPABASE_SECRET_KEY is not set");
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, { auth: { persistSession: false } });
}

export const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80);

export const timeAgo = (iso?: string | null) => {
  if (!iso) return "";
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 3600) return `${Math.max(1, Math.round(diff / 60))} min ago`;
  if (diff < 86400) return `${Math.round(diff / 3600)}h ago`;
  if (diff < 172800) return "Yesterday";
  return new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

/* Simple text format for article bodies:
   "## Heading", "> quote", "- list item", blank line between paragraphs. */
import type { Block } from "@/lib/content";

export function textToBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of text.replace(/\r/g, "").split(/\n{2,}/)) {
    const lines = chunk.split("\n").filter((l) => l.trim());
    if (!lines.length) continue;
    if (lines.every((l) => /^\s*[-*]\s+/.test(l))) {
      blocks.push({ type: "list", items: lines.map((l) => l.replace(/^\s*[-*]\s+/, "")) });
    } else if (/^##\s+/.test(lines[0])) {
      blocks.push({ type: "h2", text: lines[0].replace(/^##\s+/, "") });
      if (lines.length > 1) blocks.push({ type: "p", text: lines.slice(1).join(" ") });
    } else if (/^>\s?/.test(lines[0])) {
      blocks.push({ type: "quote", text: lines.map((l) => l.replace(/^>\s?/, "")).join(" ") });
    } else {
      blocks.push({ type: "p", text: lines.join(" ") });
    }
  }
  return blocks;
}

export function blocksToText(blocks?: Block[] | null): string {
  return (blocks ?? [])
    .map((b) =>
      b.type === "h2" ? `## ${b.text}` : b.type === "quote" ? `> ${b.text}` : b.type === "list" ? b.items.map((i) => `- ${i}`).join("\n") : b.type === "html" ? b.html.replace(/<[^>]+>/g, " ") : b.text,
    )
    .join("\n\n");
}
