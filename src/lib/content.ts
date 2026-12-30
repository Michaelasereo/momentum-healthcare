import { cacheLife, cacheTag } from "next/cache";
import { publicClient } from "@/lib/supabase/public";
import type { ArticleCardData } from "@/components/cards";
import { photos, type PhotoRef } from "@/lib/photos";

// Content comes from Supabase once the team publishes it in the CMS.
// Until then every list falls back to the placeholder items from the hi-fi designs.

const storageUrl = (bucket: string, path?: string | null) =>
  path ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${bucket}/${path}` : null;

const fmtDate = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "";

/* ── Rich text ─────────────────────────────────────────────────────────── */
export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "html"; html: string };

/* ── Blog ──────────────────────────────────────────────────────────────── */
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  author: string;
  date: string;
  image?: string | null;
  imageAlt?: string | null;
  photo?: PhotoRef;
  body: Block[];
  takeaways?: string[];
  relatedProduct?: { title: string; slug: string };
};

const sampleBody: Block[] = [
  { type: "h2", text: "Why move to an EMR" },
  { type: "p", text: "Article body text. Structured with clear headings so readers and search engines can follow the argument. Paragraphs stay short and focused on one idea each." },
  { type: "h2", text: "Planning the switch" },
  { type: "p", text: "Article body text covering scope, data migration and the order in which departments move across." },
  { type: "h2", text: "Training your team" },
  { type: "p", text: "Article body text on training staff and keeping services running during the change." },
  { type: "quote", text: "A pull quote that highlights the key point of the section." },
  { type: "h2", text: "Measuring success" },
  { type: "p", text: "Article body text on the measures that show the change is working." },
];

const post = (slug: string, title: string, category: string, readMinutes: number, photo: PhotoRef, excerpt = "Short summary of the article, to be written by Momentum."): Post => ({
  slug, title, category, readMinutes, photo, excerpt, author: "Author name", date: "12 Dec 2026", body: sampleBody,
  takeaways: ["Plan the scope before choosing software", "Migrate data in stages", "Train staff early"],
  relatedProduct: { title: "Multi-Specialist Hospital EMR", slug: "multi-specialist-hospital" },
});

export const PLACEHOLDER_POSTS: Post[] = [
  post("from-paper-to-connected-care", "From paper to connected care: a practical guide to adopting an EMR", "Digital Health", 8, photos.clinic[0], "What hospitals and clinics should plan for when moving from paper records to a digital system."),
  post("planning-medical-treatment-abroad", "Planning medical treatment abroad: a practical checklist", "Medical Tourism", 5, photos.posts[0]),
  post("moving-from-paper-records-to-an-emr", "Moving from paper records to an EMR", "Digital Health", 6, photos.posts[1]),
  post("building-a-stronger-healthcare-workforce", "Building a stronger healthcare workforce", "Consulting", 4, photos.posts[2]),
  post("what-to-look-for-in-a-dental-emr", "What to look for in a dental EMR", "Products", 5, photos.clinic[3]),
  post("reducing-stock-losses-with-batch-and-expiry-tracking", "Reducing stock losses with batch and expiry tracking", "Products", 4, photos.projects[1]),
  post("five-skills-healthcare-employers-look-for", "Five skills healthcare employers look for", "Academy", 3, photos.services["momentum-academy"]),
  post("how-healthcare-brands-can-build-trust-online", "How healthcare brands can build trust online", "Consulting", 4, photos.services["health-digital-marketing"]),
  post("fitness-for-work-assessments-explained", "Fitness-for-work assessments explained", "Products", 6, photos.clinic[1]),
  post("tracking-patient-outcomes-in-physiotherapy", "Tracking patient outcomes in physiotherapy", "Products", 4, photos.clinic[2]),
];

export const postCard = (p: Post): ArticleCardData => ({
  href: `/blog/${p.slug}`,
  meta: `${p.category} · ${p.readMinutes} min read`,
  title: p.title,
  image: p.image,
  imageAlt: p.imageAlt,
  photo: p.photo,
});

type PostRow = {
  slug: string; title: string; excerpt: string | null; category: string | null; read_minutes: number | null;
  author_name: string | null; published_at: string | null; cover_image: string | null; cover_alt: string | null; body: Block[] | null;
};

const fromRow = (r: PostRow): Post => ({
  slug: r.slug, title: r.title, excerpt: r.excerpt ?? "", category: r.category ?? "Insights", readMinutes: r.read_minutes ?? 5,
  author: r.author_name ?? "Momentum Healthcare", date: fmtDate(r.published_at), image: storageUrl("media", r.cover_image),
  imageAlt: r.cover_alt, body: r.body ?? [],
});

export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  const db = publicClient();
  if (!db) return PLACEHOLDER_POSTS;
  const { data } = await db.from("posts").select("*").eq("status", "published").order("published_at", { ascending: false });
  return data?.length ? (data as PostRow[]).map(fromRow) : PLACEHOLDER_POSTS;
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts", `post:${slug}`);
  return (await getPosts()).find((p) => p.slug === slug) ?? null;
}

export async function getLatestPosts(limit = 3): Promise<ArticleCardData[]> {
  return (await getPosts()).slice(1, limit + 1).map(postCard);
}

/* ── Projects ──────────────────────────────────────────────────────────── */
export type Project = {
  slug: string;
  title: string;
  service: string;
  category: string;
  sector: string;
  year: string;
  client: string;
  photo?: PhotoRef;
  image?: string | null;
  story: { heading: string; body: string }[];
  results: { value: string; label: string }[];
};

const project = (slug: string, service: string, category: string, sector: string, year: string, photo: PhotoRef): Project => ({
  slug, service, category, sector, year, photo, client: "Name, with approval",
  title: "Project name and short outcome",
  story: [
    { heading: "The challenge", body: "What the client needed and why it mattered. Body text to be written per project." },
    { heading: "Our approach", body: "How Momentum planned and ran the work. Body text to be written per project." },
    { heading: "What we delivered", body: "Activities and deliverables, listed clearly. Body text to be written per project." },
    { heading: "The outcome", body: "Results supported by evidence and approved by the client. Body text to be written per project." },
  ],
  results: [
    { value: "00%", label: "Result metric" },
    { value: "00", label: "Result metric" },
    { value: "00x", label: "Result metric" },
  ],
});

export const PLACEHOLDER_PROJECTS: Project[] = [
  project("sample-consulting-project", "Healthcare Consulting", "Consulting", "Hospital", "2026", photos.projects[0]),
  project("sample-software-project", "Digital Health Software", "Software", "Clinic", "2025", photos.projects[1]),
  project("sample-media-project", "Health Digital Marketing", "Media", "Brand", "2025", photos.projects[2]),
  project("sample-academy-project", "Momentum Academy", "Training", "Training", "2025", photos.services["momentum-academy"]),
  project("sample-medical-tourism-project", "Medical Tourism", "Implementation", "Partnership", "2024", photos.services["medical-tourism"]),
  project("sample-research-project", "Research Support", "Consulting", "Public health", "2024", photos.clinic[1]),
];

export const projectCard = (p: Project): ArticleCardData => ({
  href: `/projects/${p.slug}`,
  meta: `${p.service} · ${p.sector} · ${p.year}`,
  title: p.title,
  image: p.image,
  photo: p.photo,
});

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");
  const db = publicClient();
  if (!db) return PLACEHOLDER_PROJECTS;
  const { data } = await db.from("projects").select("*").eq("status", "published").order("published_at", { ascending: false });
  if (!data?.length) return PLACEHOLDER_PROJECTS;
  return data.map((r) => ({
    slug: r.slug, title: r.title, service: r.service ?? "Project", category: r.service ?? "Consulting", sector: r.client_name ?? "",
    year: r.published_at ? String(new Date(r.published_at).getFullYear()) : "", client: r.client_name ?? "",
    image: storageUrl("media", r.cover_image),
    story: Array.isArray(r.body) ? r.body : [], results: Array.isArray(r.outcomes) ? r.outcomes : [],
  }));
}

export async function getProject(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("projects", `project:${slug}`);
  return (await getProjects()).find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedProjects(limit = 3): Promise<ArticleCardData[]> {
  return (await getProjects()).slice(0, limit).map(projectCard);
}

/* ── Reports ───────────────────────────────────────────────────────────── */
export type Report = {
  slug: string;
  title: string;
  type: string;
  access: "Free" | "Gated" | "Premium";
  summary: string;
  pages?: number;
  fileUrl?: string | null;
};

const report = (slug: string, title: string, type: string, access: Report["access"] = "Free"): Report => ({
  slug, title, type, access, summary: "Short abstract of the report in one or two lines.", pages: 24,
});

export const PLACEHOLDER_REPORTS: Report[] = [
  report("state-of-digital-health-adoption", "State of digital health adoption in Nigerian hospitals", "Industry report"),
  report("checklist-choosing-a-hospital-emr", "Checklist: choosing a hospital EMR", "Guide"),
  report("workforce-trends-in-healthcare", "Workforce trends in healthcare", "Research brief"),
  report("hospital-emr-brochure", "Multi-Specialist Hospital EMR brochure", "Product brochure"),
  report("medical-tourism-what-patients-need-to-know", "Medical tourism: what patients need to know", "Whitepaper", "Gated"),
  report("pharmacy-operations-benchmark", "Pharmacy operations benchmark", "Industry report", "Premium"),
];

export async function getReports(): Promise<Report[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("reports");
  const db = publicClient();
  if (!db) return PLACEHOLDER_REPORTS;
  const { data } = await db.from("reports").select("*").eq("status", "published").order("published_at", { ascending: false });
  if (!data?.length) return PLACEHOLDER_REPORTS;
  return data.map((r) => ({
    slug: r.slug, title: r.title, type: r.category ?? "Report", access: "Gated" as const, summary: r.summary ?? "",
    pages: r.pages ?? undefined, fileUrl: storageUrl("reports", r.file_path),
  }));
}

export async function getReport(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("reports", `report:${slug}`);
  return (await getReports()).find((r) => r.slug === slug) ?? null;
}

/* ── Careers ───────────────────────────────────────────────────────────── */
export type Job = {
  slug: string;
  title: string;
  team: string;
  location: string;
  mode: string;
  type: string;
  momentum: boolean;
  employer?: string;
  closes?: string;
  applyUrl?: string;
  summary: string;
  duties: string[];
  requirements: string[];
  benefits: string[];
};

const job = (slug: string, title: string, team: string, location: string, mode: string, type: string, extra: Partial<Job> = {}): Job => ({
  slug, title, team, location, mode, type, momentum: true,
  summary: "Role summary to be written by Momentum. Two or three sentences on the purpose of the role and the team it sits in.",
  duties: ["Support healthcare organisations with strategy and operations", "Assess processes and recommend improvements", "Prepare reports and client presentations", "Work with the research and media teams"],
  requirements: ["Degree in a health or business field", "3+ years in healthcare or consulting", "Clear writing and presentation skills", "Comfort working with data"],
  benefits: ["Competitive pay", "Hybrid working", "Learning through Momentum Academy"],
  ...extra,
});

export const PLACEHOLDER_JOBS: Job[] = [
  job("healthcare-consultant", "Healthcare Consultant", "Consulting", "Lagos", "Hybrid", "Full-time"),
  job("frontend-developer", "Frontend Developer", "Digital Health", "Lagos", "Remote", "Full-time"),
  job("content-and-media-associate", "Content and Media Associate", "Digital Marketing", "Lagos", "On-site", "Full-time"),
  job("academy-programme-coordinator", "Academy Programme Coordinator", "Academy", "Lagos", "Hybrid", "Contract"),
  job("medical-officer", "Medical Officer", "Clinical", "Abuja", "On-site", "Full-time", { momentum: false, employer: "Employer name", closes: "20 Dec 2026", applyUrl: "#" }),
  job("pharmacist", "Pharmacist", "Pharmacy", "Lagos", "On-site", "Full-time", { momentum: false, employer: "Employer name", closes: "05 Jan 2027", applyUrl: "#" }),
  job("hospital-administrator", "Hospital Administrator", "Administration", "Port Harcourt", "Hybrid", "Full-time", { momentum: false, employer: "Employer name", closes: "10 Jan 2027", applyUrl: "#" }),
  job("health-data-analyst", "Health Data Analyst", "Technology", "Remote", "Remote", "Contract", { momentum: false, employer: "Employer name", closes: "15 Jan 2027", applyUrl: "#" }),
];

export async function getJobs(): Promise<Job[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("jobs");
  const db = publicClient();
  if (!db) return PLACEHOLDER_JOBS;
  const { data } = await db.from("jobs").select("*").eq("status", "published").order("published_at", { ascending: false });
  if (!data?.length) return PLACEHOLDER_JOBS;
  return data.map((r) => ({
    slug: r.slug, title: r.title, team: r.department ?? "", location: r.location ?? "", mode: r.body?.mode ?? "", type: r.work_type ?? "",
    momentum: r.is_momentum_role, employer: r.company, closes: r.closes_on ? fmtDate(r.closes_on) : undefined, applyUrl: r.body?.apply_url,
    summary: r.summary ?? "", duties: r.body?.duties ?? [], requirements: r.body?.requirements ?? [], benefits: r.body?.benefits ?? [],
  }));
}

export async function getJob(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("jobs", `job:${slug}`);
  return (await getJobs()).find((j) => j.slug === slug) ?? null;
}

/* ── Brand assets managed in the CMS media library ─────────────────────── */
export type MediaAsset = { url: string; alt: string };

/** Images uploaded to a media-library folder ("clients" for client logos, "badges" for the NDPR badge). */
export async function getMediaFolder(folder: string): Promise<MediaAsset[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("media", `media:${folder}`);
  const db = publicClient();
  if (!db) return [];
  const { data } = await db.from("media").select("path,alt").eq("folder", folder).order("created_at", { ascending: true });
  return (data ?? []).map((m) => ({ url: storageUrl("media", m.path)!, alt: m.alt ?? "" }));
}
