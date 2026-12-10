import { cacheLife, cacheTag } from "next/cache";
import { publicClient } from "@/lib/supabase/public";
import { site } from "@/lib/site";

export type Settings = {
  email: string;
  phone: string;
  address: string;
  hours: string;
  calendlyUrl: string;
  socials: { facebook: string; x: string; linkedin: string; tiktok: string; instagram: string };
  stats: { value: string; label: string }[];
};

export const DEFAULT_SETTINGS: Settings = {
  email: site.email,
  phone: site.phone,
  address: `Office address, ${site.address}`,
  hours: "Monday to Friday, 9:00 to 17:00 WAT",
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "",
  socials: {
    facebook: "https://www.facebook.com/Momentumhealthcares",
    x: "https://x.com/momentumHCare",
    linkedin: "https://www.linkedin.com/company/momentum-healthcare-group/",
    tiktok: "https://www.tiktok.com/@momentumhealthcare",
    instagram: "https://www.instagram.com/momentum_healthcare",
  },
  stats: [
    { value: "5", label: "Service areas" },
    { value: "6", label: "Digital products" },
    { value: "00+", label: "Clients served" },
    { value: "00+", label: "Projects completed" },
  ],
};

/** Site-wide settings edited under CMS → Settings, merged over the defaults above. */
export async function getSettings(): Promise<Settings> {
  "use cache";
  cacheLife("hours");
  cacheTag("settings");
  const db = publicClient();
  if (!db) return DEFAULT_SETTINGS;
  const { data } = await db.from("site_settings").select("data").eq("id", 1).maybeSingle();
  const d = (data?.data ?? {}) as Partial<Settings>;
  return {
    ...DEFAULT_SETTINGS,
    ...Object.fromEntries(Object.entries(d).filter(([, v]) => v !== "" && v != null)),
    socials: { ...DEFAULT_SETTINGS.socials, ...(d.socials ?? {}) },
    stats: d.stats?.length ? d.stats : DEFAULT_SETTINGS.stats,
  } as Settings;
}
