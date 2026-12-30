import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { publicClient } from "@/lib/supabase/public";

export type PageOverride = {
  seoTitle?: string;
  seoDescription?: string;
  eyebrow?: string;
  headline?: string;
  intro?: string;
  heroImage?: string;
  heroAlt?: string;
  faq?: { q: string; a: string }[];
  /** Numbers band on service pages. */
  stats?: { value: string; label: string }[];
  statsTitle?: string;
  statsIntro?: string;
  statsHidden?: boolean;
  /** Key features list on product pages. */
  features?: string[];
  /** Product screenshots ("See the product"). */
  screens?: { src: string; caption: string }[];
};

/** Published edits made under CMS → Pages for a route (hero copy, hero image, SEO). */
export async function getPageOverride(path: string): Promise<PageOverride> {
  "use cache";
  cacheLife("hours");
  cacheTag("pages", `page:${path}`);
  const db = publicClient();
  if (!db) return {};
  const { data } = await db.from("pages").select("seo_title,seo_description,sections").eq("path", path).eq("status", "published").maybeSingle();
  if (!data) return {};
  const s = (data.sections ?? {}) as Record<string, string>;
  const faqRaw = (data.sections as { faq?: unknown } | null)?.faq;
  const raw = (data.sections ?? {}) as { stats?: unknown; stats_hidden?: unknown };
  const stats = Array.isArray(raw.stats) ? (raw.stats as { value: string; label: string }[]).filter((x) => x?.value?.trim() && x?.label?.trim()) : [];
  const faq = Array.isArray(faqRaw) ? (faqRaw as { q: string; a: string }[]).filter((x) => x?.q?.trim() && x?.a?.trim()) : [];
  const img = s.hero_image ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/${s.hero_image}` : undefined;
  const clean = (v?: string | null) => (v && v.trim() ? v : undefined);
  return {
    seoTitle: clean(data.seo_title),
    seoDescription: clean(data.seo_description),
    eyebrow: clean(s.eyebrow),
    headline: clean(s.headline),
    intro: clean(s.intro),
    heroImage: img,
    heroAlt: clean(s.hero_alt),
    faq: faq.length ? faq : undefined,
    stats: stats.length ? stats : undefined,
    statsTitle: clean(s.stats_title),
    statsIntro: clean(s.stats_intro),
    statsHidden: raw.stats_hidden === true,
    features: (() => {
      const f = (data.sections as { features?: unknown } | null)?.features;
      const list = Array.isArray(f) ? (f as unknown[]).filter((x): x is string => typeof x === "string" && x.trim() !== "") : [];
      // An empty saved list hides the section; no saved list means "use the designed one".
      return Array.isArray(f) ? list : undefined;
    })(),
    screens: (() => {
      const v = (data.sections as { screens?: unknown } | null)?.screens;
      return Array.isArray(v) ? (v as { src: string; caption: string }[]).filter((x) => x && typeof x.src === "string" && x.src) : undefined;
    })(),
  };
}

/** Metadata for a static page, with any CMS SEO edits applied. */
export async function pageMetadata(path: string, fallback: Metadata): Promise<Metadata> {
  const o = await getPageOverride(path);
  return {
    ...fallback,
    ...(o.seoTitle ? { title: o.seoTitle } : {}),
    ...(o.seoDescription ? { description: o.seoDescription } : {}),
    alternates: { canonical: path },
  };
}
