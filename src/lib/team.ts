import { cacheLife, cacheTag } from "next/cache";
import { publicClient } from "@/lib/supabase/public";

export type TeamMember = { id: string; name: string; role: string; photo: string | null; photoAlt: string; linkedin: string | null };

const storage = (path: string) => `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/${path}`;

/** Published team members in display order. Empty until the team is added in CMS → Team. */
export async function getTeam(): Promise<TeamMember[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("team");
  const db = publicClient();
  if (!db) return [];
  const { data, error } = await db
    .from("team_members")
    .select("id,name,role,photo_path,photo_alt,linkedin")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) return [];
  return (data ?? []).map((m) => ({
    id: m.id,
    name: m.name,
    role: m.role ?? "",
    photo: m.photo_path ? storage(m.photo_path) : null,
    photoAlt: m.photo_alt || `Portrait of ${m.name}`,
    linkedin: m.linkedin,
  }));
}
