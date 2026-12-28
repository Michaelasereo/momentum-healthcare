"use server";

import { revalidatePath, updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { requireStaff, serviceClient } from "@/lib/admin";

const s = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

/* Media */
export async function saveMediaAlt(f: FormData) {
  const { db } = await requireStaff(["admin", "operations"]);
  await db.from("media").update({ alt: s(f, "alt") || null }).eq("id", s(f, "id"));
  updateTag("media");
  revalidatePath("/admin/media");
}

export async function deleteMedia(f: FormData) {
  const { db } = await requireStaff(["admin", "operations"]);
  const path = s(f, "path");
  await db.storage.from("media").remove([path]);
  await db.from("media").delete().eq("id", s(f, "id"));
  updateTag("media");
  revalidatePath("/admin/media");
}

/* Leads */
export async function updateLead(f: FormData) {
  const { db } = await requireStaff(["admin", "sales"]);
  const id = s(f, "id");
  await db.from("leads").update({ status: s(f, "status"), notes: s(f, "notes") || null }).eq("id", id);
  redirect(`/admin/leads/${id}?saved=1`);
}

/* Users */
export async function inviteUser(f: FormData) {
  await requireStaff(["admin"]);
  const email = s(f, "email").toLowerCase();
  const role = s(f, "role");
  const full_name = s(f, "full_name");
  if (!email || !full_name || !["admin", "operations", "sales"].includes(role)) redirect("/admin/users?error=missing");
  const admin = serviceClient();
  // Use the address the admin is on, so invites work before and after the domain switch.
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const origin = host ? `${h.get("x-forwarded-proto") ?? "https"}://${host}` : (process.env.NEXT_PUBLIC_SITE_URL ?? "");
  const { data, error } = await admin.auth.admin.inviteUserByEmail(email, { redirectTo: `${origin}/admin/login/set-password` });
  if (error) redirect(`/admin/users?error=${encodeURIComponent(error.message)}`);
  await admin.from("staff").upsert({ id: data.user.id, full_name, role });
  redirect("/admin/users?invited=1");
}

export async function updateUser(f: FormData) {
  const { staff } = await requireStaff(["admin"]);
  const id = s(f, "id");
  if (id === staff.id) redirect("/admin/users?error=You%20can%27t%20change%20your%20own%20role");
  const admin = serviceClient();
  await admin.from("staff").update({ role: s(f, "role"), active: s(f, "active") === "true" }).eq("id", id);
  revalidatePath("/admin/users");
}

/** Called after browser uploads so the website picks up new logos/badges straight away. */
export async function refreshMedia() {
  await requireStaff(["admin", "operations"]);
  updateTag("media");
}

/* ── Inline images for the rich article editor ── */
export async function uploadInlineImage(f: FormData): Promise<{ url: string } | { error: string }> {
  const { db } = await requireStaff(["admin", "operations"]);
  const file = f.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose an image." };
  if (!file.type.startsWith("image/")) return { error: "That file is not an image." };
  if (file.size > 4 * 1024 * 1024) return { error: "Images must be 4 MB or smaller." };
  const path = `blog/inline/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, "_")}`;
  const { error } = await db.storage.from("media").upload(path, file, { contentType: file.type });
  if (error) return { error: `Upload failed: ${error.message}` };
  await db.from("media").insert({ path, alt: String(f.get("alt") ?? "").trim() || null, folder: "blog" });
  updateTag("media");
  return { url: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/${path}` };
}
