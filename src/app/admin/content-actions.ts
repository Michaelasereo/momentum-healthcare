"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff, slugify, textToBlocks } from "@/lib/admin";
import { cleanArticleHtml } from "@/lib/rich-text";

const s = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const orNull = (v: string) => (v ? v : null);

async function uploadCover(db: Awaited<ReturnType<typeof requireStaff>>["db"], f: FormData, folder: string, field = "cover_file") {
  const file = f.get(field);
  if (!(file instanceof File) || file.size === 0) return null;
  const path = `${folder}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, "_")}`;
  const { error } = await db.storage.from("media").upload(path, file, { contentType: file.type });
  if (error) throw new Error(`Image upload failed: ${error.message}`);
  await db.from("media").insert({ path, alt: s(f, "cover_alt") || null, folder });
  return path;
}

function publishFields(f: FormData) {
  const status = s(f, "status") || "draft";
  const at = s(f, "published_at");
  return {
    status,
    published_at: at ? new Date(at).toISOString() : status === "published" ? new Date().toISOString() : null,
  };
}

/* ── Blog ── */
export async function savePost(f: FormData) {
  const { db } = await requireStaff(["admin", "operations"]);
  const id = s(f, "id");
  const cover = await uploadCover(db, f, "blog");
  const row = {
    title: s(f, "title"),
    slug: slugify(s(f, "slug") || s(f, "title")),
    excerpt: orNull(s(f, "excerpt")),
    category: orNull(s(f, "category")),
    author_name: orNull(s(f, "author_name")),
    read_minutes: Number(s(f, "read_minutes")) || null,
    body: f.has("body_html") ? [{ type: "html", html: cleanArticleHtml(s(f, "body_html")) }] : textToBlocks(s(f, "body")),
    seo_title: orNull(s(f, "seo_title")),
    seo_description: orNull(s(f, "seo_description")),
    cover_alt: orNull(s(f, "cover_alt")),
    ...(cover ? { cover_image: cover } : {}),
    ...publishFields(f),
  };
  const res = id ? await db.from("posts").update(row).eq("id", id).select("id").single() : await db.from("posts").insert(row).select("id").single();
  if (res.error) throw new Error(res.error.message);
  updateTag("posts");
  redirect(`/admin/blog/${res.data.id}?saved=1`);
}

/* ── Projects ── */
export async function saveProject(f: FormData) {
  const { db } = await requireStaff(["admin", "operations"]);
  const id = s(f, "id");
  const cover = await uploadCover(db, f, "projects");
  const story = ["The challenge", "Our approach", "What we delivered", "The outcome"]
    .map((heading, i) => ({ heading, body: s(f, `story_${i}`) }))
    .filter((x) => x.body);
  const outcomes = [0, 1, 2].map((i) => ({ value: s(f, `result_value_${i}`), label: s(f, `result_label_${i}`) })).filter((x) => x.value);
  const row = {
    title: s(f, "title"),
    slug: slugify(s(f, "slug") || s(f, "title")),
    summary: orNull(s(f, "summary")),
    service: orNull(s(f, "service")),
    client_name: orNull(s(f, "client_name")),
    body: story,
    outcomes,
    cover_alt: orNull(s(f, "cover_alt")),
    ...(cover ? { cover_image: cover } : {}),
    ...publishFields(f),
  };
  const res = id ? await db.from("projects").update(row).eq("id", id).select("id").single() : await db.from("projects").insert(row).select("id").single();
  if (res.error) throw new Error(res.error.message);
  updateTag("projects");
  redirect(`/admin/projects/${res.data.id}?saved=1`);
}

/* ── Reports ── */
export async function saveReport(f: FormData) {
  const { db } = await requireStaff(["admin", "operations"]);
  const id = s(f, "id");
  let file_path: string | undefined;
  const pdf = f.get("pdf");
  if (pdf instanceof File && pdf.size > 0) {
    file_path = `${crypto.randomUUID()}-${pdf.name.replace(/[^\w.-]/g, "_")}`;
    const { error } = await db.storage.from("reports").upload(file_path, pdf, { contentType: pdf.type || "application/pdf" });
    if (error) throw new Error(`File upload failed: ${error.message}`);
  }
  const row = {
    title: s(f, "title"),
    slug: slugify(s(f, "slug") || s(f, "title")),
    summary: orNull(s(f, "summary")),
    category: orNull(s(f, "category")),
    pages: Number(s(f, "pages")) || null,
    ...(file_path ? { file_path } : {}),
    ...publishFields(f),
  };
  const res = id ? await db.from("reports").update(row).eq("id", id).select("id").single() : await db.from("reports").insert(row).select("id").single();
  if (res.error) throw new Error(res.error.message);
  updateTag("reports");
  redirect(`/admin/reports/${res.data.id}?saved=1`);
}

/* ── Careers ── */
export async function saveJob(f: FormData) {
  const { db } = await requireStaff(["admin", "operations"]);
  const id = s(f, "id");
  const lines = (k: string) => s(f, k).split("\n").map((l) => l.replace(/^[-*]\s*/, "").trim()).filter(Boolean);
  const momentum = s(f, "is_momentum_role") !== "false";
  const row = {
    title: s(f, "title"),
    slug: slugify(s(f, "slug") || s(f, "title")),
    is_momentum_role: momentum,
    company: momentum ? "Momentum Healthcare" : s(f, "company") || "Employer",
    department: orNull(s(f, "department")),
    location: orNull(s(f, "location")),
    work_type: orNull(s(f, "work_type")),
    summary: orNull(s(f, "summary")),
    closes_on: orNull(s(f, "closes_on")),
    body: { mode: s(f, "mode"), apply_url: s(f, "apply_url"), duties: lines("duties"), requirements: lines("requirements"), benefits: lines("benefits") },
    ...publishFields(f),
  };
  const res = id ? await db.from("jobs").update(row).eq("id", id).select("id").single() : await db.from("jobs").insert(row).select("id").single();
  if (res.error) throw new Error(res.error.message);
  updateTag("jobs");
  redirect(`/admin/careers/${res.data.id}?saved=1`);
}

/* ── Delete (any content type) ── */
const tables = { blog: ["posts", "posts"], projects: ["projects", "projects"], reports: ["reports", "reports"], careers: ["jobs", "jobs"] } as const;

export async function deleteItem(f: FormData) {
  const { db } = await requireStaff(["admin", "operations"]);
  const type = s(f, "type") as keyof typeof tables;
  const [table, tag] = tables[type];
  const { error } = await db.from(table).delete().eq("id", s(f, "id"));
  if (error) throw new Error(error.message);
  updateTag(tag);
  redirect(`/admin/${type}`);
}

/* ── Pages (hero copy, hero image, FAQ and SEO per route) ── */
const publicMedia = (path: string) => `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/${path}`;

/** Product screenshots from the Pages editor: keep, caption, reorder, replace, remove, add. */
async function collectScreens(db: Awaited<ReturnType<typeof requireStaff>>["db"], f: FormData) {
  const out: { src: string; caption: string; order: number }[] = [];
  const n = Number(s(f, "screen_count")) || 0;
  for (let i = 0; i < n; i++) {
    if (f.get(`screen_remove_${i}`) === "on") continue;
    const replaced = await uploadCover(db, f, "screens", `screen_file_${i}`);
    const src = replaced ? publicMedia(replaced) : s(f, `screen_src_${i}`);
    if (src) out.push({ src, caption: s(f, `screen_caption_${i}`), order: Number(s(f, `screen_order_${i}`)) || i + 1 });
  }
  for (let k = 0; k < 2; k++) {
    const added = await uploadCover(db, f, "screens", `screen_new_file_${k}`);
    if (added) out.push({ src: publicMedia(added), caption: s(f, `screen_new_caption_${k}`), order: 1000 + k });
  }
  return out.sort((a, b) => a.order - b.order).map(({ src, caption }) => ({ src, caption }));
}

function parseList(json: string) {
  try {
    const v = JSON.parse(json || "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string" && x.trim()).map((x: string) => x.trim()).slice(0, 40) : [];
  } catch {
    return [];
  }
}

function parseFaq(json: string) {
  try {
    const v = JSON.parse(json || "[]");
    return Array.isArray(v) ? v.filter((x) => x && typeof x.q === "string" && typeof x.a === "string" && x.q.trim() && x.a.trim()).slice(0, 30) : [];
  } catch {
    return [];
  }
}
export async function savePage(f: FormData) {
  const { db, staff } = await requireStaff(["admin", "operations"]);
  const path = s(f, "path");
  const cover = await uploadCover(db, f, "pages");
  const icon = await uploadCover(db, f, "icons", "icon_file");
  const screens = f.has("screens_form") ? await collectScreens(db, f) : null;
  const { data: existing } = await db.from("pages").select("sections").eq("path", path).maybeSingle();
  const prev = (existing?.sections ?? {}) as Record<string, string>;
  const sections = {
    eyebrow: s(f, "eyebrow"),
    headline: s(f, "headline"),
    intro: s(f, "intro"),
    hero_alt: s(f, "cover_alt"),
    hero_image: f.get("remove_image") === "on" ? "" : cover ?? prev.hero_image ?? "",
    ...(f.has("svc_stat_value_0")
      ? {
          stats: [0, 1, 2, 3].map((i) => ({ value: s(f, `svc_stat_value_${i}`), label: s(f, `svc_stat_label_${i}`) })).filter((x) => x.value && x.label),
          stats_title: s(f, "stats_title"),
          stats_intro: s(f, "stats_intro"),
          stats_hidden: f.get("stats_hidden") === "on",
        }
      : {
          stats: (prev as Record<string, unknown>).stats ?? [],
          stats_title: prev.stats_title ?? "",
          stats_intro: prev.stats_intro ?? "",
          stats_hidden: (prev as Record<string, unknown>).stats_hidden ?? false,
        }),
    screens: screens ?? (prev as Record<string, unknown>).screens,
    features: f.has("features_json") ? parseList(s(f, "features_json")) : (prev as Record<string, unknown>).features ?? [],
    icon: f.get("remove_icon") === "on" ? "" : icon ?? (prev as Record<string, string>).icon ?? "",
    faq: f.has("faq_json") ? parseFaq(s(f, "faq_json")) : (prev as Record<string, unknown>).faq ?? [],
  };
  const { error } = await db.from("pages").upsert(
    {
      path,
      title: s(f, "title") || path,
      seo_title: orNull(s(f, "seo_title")),
      seo_description: orNull(s(f, "seo_description")),
      sections,
      status: s(f, "status") === "published" ? "published" : "draft",
      updated_by: staff.id,
    },
    { onConflict: "path" },
  );
  if (error) throw new Error(error.message);
  updateTag("pages");
  redirect(`/admin/pages/edit?path=${encodeURIComponent(path)}&saved=1`);
}

/* ── Settings ── */
async function readSettings(db: Awaited<ReturnType<typeof requireStaff>>["db"]) {
  const { data } = await db.from("site_settings").select("data").eq("id", 1).maybeSingle();
  return (data?.data ?? {}) as Record<string, unknown>;
}

export async function saveSettings(f: FormData) {
  const { db } = await requireStaff(["admin"]);
  const data = {
    ...(await readSettings(db)),
    email: s(f, "email"),
    phone: s(f, "phone"),
    address: s(f, "address"),
    hours: s(f, "hours"),
    calendlyUrl: s(f, "calendlyUrl"),
    socials: { facebook: s(f, "facebook"), x: s(f, "x"), linkedin: s(f, "linkedin"), tiktok: s(f, "tiktok"), instagram: s(f, "instagram") },
  };
  const { error } = await db.from("site_settings").update({ data }).eq("id", 1);
  if (error) throw new Error(error.message);
  updateTag("settings");
  redirect("/admin/settings?saved=1");
}

/* ── Home page layout and the About + numbers section ── */
export async function saveHome(f: FormData) {
  const { db } = await requireStaff(["admin", "operations"]);
  let order: string[] = [];
  let hidden: string[] = [];
  try {
    order = JSON.parse(s(f, "home_order") || "[]");
    hidden = JSON.parse(s(f, "home_hidden") || "[]");
  } catch {
    /* keep defaults */
  }
  const data = {
    ...(await readSettings(db)),
    homeOrder: order,
    homeHidden: hidden,
    homeAbout: { eyebrow: s(f, "about_eyebrow"), title: s(f, "about_title"), intro: s(f, "about_intro"), buttonLabel: s(f, "about_button") },
    stats: [0, 1, 2, 3].map((i) => ({ value: s(f, `stat_value_${i}`), label: s(f, `stat_label_${i}`) })).filter((x) => x.value && x.label),
  };
  const { error } = await db.from("site_settings").update({ data }).eq("id", 1);
  if (error) throw new Error(error.message);
  updateTag("settings");
  redirect("/admin/home?saved=1");
}

/* ── Team ── */
const TEAM_HINT_TABLE = "team_members";

export async function saveTeamMember(f: FormData) {
  const { db } = await requireStaff(["admin", "operations"]);
  const id = s(f, "id");
  const photo = await uploadCover(db, f, "team");
  const linkedin = s(f, "linkedin");
  const row = {
    name: s(f, "name"),
    role: orNull(s(f, "role")),
    linkedin: linkedin ? (/^https?:\/\//.test(linkedin) ? linkedin : `https://${linkedin}`) : null,
    photo_alt: orNull(s(f, "cover_alt")),
    sort_order: Number(s(f, "sort_order")) || 0,
    published: !f.has("published") || f.getAll("published").includes("on"),
    ...(photo ? { photo_path: photo } : {}),
    ...(f.get("remove_photo") === "on" ? { photo_path: null } : {}),
  };
  if (!row.name) throw new Error("Add the team member's name.");
  const res = id ? await db.from(TEAM_HINT_TABLE).update(row).eq("id", id) : await db.from(TEAM_HINT_TABLE).insert(row);
  if (res.error) throw new Error(res.error.message);
  updateTag("team");
  redirect(`/admin/team?saved=${id ? "updated" : "added"}`);
}

export async function deleteTeamMember(f: FormData) {
  const { db } = await requireStaff(["admin", "operations"]);
  const { error } = await db.from(TEAM_HINT_TABLE).delete().eq("id", s(f, "id"));
  if (error) throw new Error(error.message);
  updateTag("team");
  redirect("/admin/team?saved=removed");
}
