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
  /** Home page: order of the movable sections, and which are hidden. */
  homeOrder: HomeSectionKey[];
  homeHidden: HomeSectionKey[];
  /** Home page "About + numbers" section copy. */
  homeAbout: { eyebrow: string; title: string; intro: string; buttonLabel: string };
};

export const HOME_SECTIONS = {
  services: "Our services",
  clients: "Client logos",
  about: "About Momentum and numbers",
  projects: "Featured projects",
  products: "Our products",
  insights: "Latest insights",
} as const;
export type HomeSectionKey = keyof typeof HOME_SECTIONS;
const HOME_KEYS = Object.keys(HOME_SECTIONS) as HomeSectionKey[];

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
  homeOrder: HOME_KEYS,
  homeHidden: [],
  homeAbout: {
    eyebrow: "About Momentum",
    title: "Driving Progress Across the Healthcare Industry",
    intro:
      "We work with hospitals, clinics, healthcare professionals, pharmaceutical companies, health organisations and other stakeholders to address operational challenges, strengthen healthcare delivery and unlock new opportunities for growth.",
    buttonLabel: "Learn More About Us",
  },
};

/** Keeps a saved order valid: known keys only, and any new section appended at the end. */
function cleanOrder(order?: string[]): HomeSectionKey[] {
  const known = (order ?? []).filter((k): k is HomeSectionKey => HOME_KEYS.includes(k as HomeSectionKey));
  return [...new Set([...known, ...HOME_KEYS])];
}

function merge(d: Partial<Settings>): Settings {
  return {
    ...DEFAULT_SETTINGS,
    ...Object.fromEntries(Object.entries(d).filter(([, v]) => v !== "" && v != null)),
    socials: { ...DEFAULT_SETTINGS.socials, ...(d.socials ?? {}) },
    stats: d.stats?.length ? d.stats : DEFAULT_SETTINGS.stats,
    homeOrder: cleanOrder(d.homeOrder),
    homeHidden: (d.homeHidden ?? []).filter((k) => HOME_KEYS.includes(k)),
    homeAbout: {
      ...DEFAULT_SETTINGS.homeAbout,
      ...Object.fromEntries(Object.entries(d.homeAbout ?? {}).filter(([, v]) => v)),
    },
  } as Settings;
}

/** Site-wide settings edited in the CMS, merged over the defaults above. */
export async function getSettings(): Promise<Settings> {
  "use cache";
  cacheLife("hours");
  cacheTag("settings");
  const db = publicClient();
  if (!db) return DEFAULT_SETTINGS;
  const { data } = await db.from("site_settings").select("data").eq("id", 1).maybeSingle();
  return merge((data?.data ?? {}) as Partial<Settings>);
}

/** Uncached read for the CMS, using the signed-in client. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getSettingsFresh(db: { from: (t: string) => any }): Promise<Settings> {
  const { data } = await db.from("site_settings").select("data").eq("id", 1).maybeSingle();
  return merge((data?.data ?? {}) as Partial<Settings>);
}
