import { cacheLife, cacheTag } from "next/cache";
import { publicClient } from "@/lib/supabase/public";
import type { ArticleCardData } from "@/components/cards";

const storageUrl = (bucket: string, path?: string | null) =>
  path ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${bucket}/${path}` : null;

// Placeholders shown until the client publishes real items in the CMS.
const PLACEHOLDER_POSTS: ArticleCardData[] = [
  { href: "/blog", meta: "Medical Tourism · 5 min read", title: "Planning medical treatment abroad: a practical checklist" },
  { href: "/blog", meta: "Digital Health · 6 min read", title: "Moving from paper records to an EMR" },
  { href: "/blog", meta: "Healthcare Consulting · 4 min read", title: "Building a stronger healthcare workforce" },
];

const PLACEHOLDER_PROJECTS: ArticleCardData[] = [
  { href: "/projects", meta: "Healthcare Consulting · Project", title: "Project name and short outcome, to be confirmed by Momentum" },
  { href: "/projects", meta: "Digital Health Software · Project", title: "Project name and short outcome, to be confirmed by Momentum" },
  { href: "/projects", meta: "Health Media Management · Project", title: "Project name and short outcome, to be confirmed by Momentum" },
];

export async function getLatestPosts(limit = 3): Promise<ArticleCardData[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  const db = publicClient();
  if (!db) return PLACEHOLDER_POSTS.slice(0, limit);
  const { data } = await db
    .from("posts")
    .select("slug,title,category,read_minutes,cover_image,cover_alt")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(limit);
  if (!data?.length) return PLACEHOLDER_POSTS.slice(0, limit);
  return data.map((p) => ({
    href: `/blog/${p.slug}`,
    meta: [p.category, p.read_minutes ? `${p.read_minutes} min read` : null].filter(Boolean).join(" · "),
    title: p.title,
    image: storageUrl("media", p.cover_image),
    imageAlt: p.cover_alt,
  }));
}

export async function getFeaturedProjects(limit = 3): Promise<ArticleCardData[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");
  const db = publicClient();
  if (!db) return PLACEHOLDER_PROJECTS.slice(0, limit);
  const { data } = await db
    .from("projects")
    .select("slug,title,service,cover_image,cover_alt")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(limit);
  if (!data?.length) return PLACEHOLDER_PROJECTS.slice(0, limit);
  return data.map((p) => ({
    href: `/projects/${p.slug}`,
    meta: `${p.service ?? "Project"} · Project`,
    title: p.title,
    image: storageUrl("media", p.cover_image),
    imageAlt: p.cover_alt,
  }));
}
