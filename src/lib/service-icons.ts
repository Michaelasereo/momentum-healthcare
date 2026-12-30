import { cacheLife, cacheTag } from "next/cache";
import { publicClient } from "@/lib/supabase/public";
import { services } from "@/lib/site";

/** Service card icons uploaded under CMS → Pages → (service). Keyed by service slug. */
export async function getServiceIcons(): Promise<Record<string, string>> {
  "use cache";
  cacheLife("hours");
  cacheTag("pages");
  const db = publicClient();
  if (!db) return {};
  const paths = services.map((s) => `/services/${s.slug}`);
  const { data } = await db.from("pages").select("path,sections").in("path", paths).eq("status", "published");
  const out: Record<string, string> = {};
  for (const row of data ?? []) {
    const icon = (row.sections as { icon?: string } | null)?.icon;
    if (icon) out[row.path.replace("/services/", "")] = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/${icon}`;
  }
  return out;
}
