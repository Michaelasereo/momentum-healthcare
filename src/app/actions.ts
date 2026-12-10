"use server";

import { publicClient } from "@/lib/supabase/public";

export type FormState = { ok?: boolean; error?: string } | null;

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/** Optional hand-off to Zoho Marketing Plus (set ZOHO_WEBHOOK_URL to enable). */
async function forwardToZoho(payload: Record<string, unknown>) {
  const url = process.env.ZOHO_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
  } catch {
    // Never block the visitor on a marketing sync failure.
  }
}

export async function subscribeToNewsletter(_: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!isEmail(email)) return { error: "Enter a valid email address." };
  const db = publicClient();
  if (db) {
    const { error } = await db.from("newsletter_subscribers").insert({ email });
    if (error && error.code !== "23505") return { error: "Something went wrong. Please try again." };
  }
  await forwardToZoho({ type: "newsletter", email });
  return { ok: true };
}

export async function submitLead(_: FormState, formData: FormData): Promise<FormState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const lead = {
    kind: get("kind") === "demo" ? "demo" : "contact",
    full_name: get("full_name"),
    email: get("email").toLowerCase(),
    phone: get("phone") || null,
    organisation: get("organisation") || null,
    interest: get("interest") || null,
    message: [get("organisation_type") && `Organisation type: ${get("organisation_type")}`, get("message")].filter(Boolean).join("\n\n") || null,
    source_page: get("source_page") || null,
  };
  if (!lead.full_name || !isEmail(lead.email)) return { error: "Please add your name and a valid email." };
  if (formData.get("consent") !== "on") return { error: "Please agree to be contacted." };
  const db = publicClient();
  if (db) {
    const { error } = await db.from("leads").insert(lead);
    if (error) return { error: "Something went wrong. Please try again." };
  }
  await forwardToZoho({ type: lead.kind, ...lead });
  return { ok: true };
}

/** Gated report download: records the lead, then the page reveals the file link. */
export async function requestReport(_: FormState, formData: FormData): Promise<FormState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const email = get("email").toLowerCase();
  if (!get("full_name") || !isEmail(email)) return { error: "Please add your name and a valid work email." };
  if (formData.get("consent") !== "on") return { error: "Please agree to the Privacy Policy." };
  const db = publicClient();
  if (db) {
    await db.from("leads").insert({
      kind: "contact",
      full_name: get("full_name"),
      email,
      organisation: get("organisation") || null,
      interest: `Report download: ${get("report")}`,
      message: [get("role") && `Role: ${get("role")}`, formData.get("updates") === "on" ? "Opted in to updates" : ""].filter(Boolean).join("\n") || null,
      source_page: get("source_page") || null,
    });
    if (formData.get("updates") === "on") await db.from("newsletter_subscribers").insert({ email });
  }
  await forwardToZoho({ type: "report", email, report: get("report") });
  return { ok: true };
}

/** Job application or talent-pool CV. CVs go to the private "cvs" bucket. */
export async function submitApplication(_: FormState, formData: FormData): Promise<FormState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const email = get("email").toLowerCase();
  if (!get("full_name") || !isEmail(email)) return { error: "Please add your name and a valid email." };
  if (formData.get("consent") !== "on") return { error: "Please agree to the Privacy Policy." };
  const cv = formData.get("cv");
  if (!(cv instanceof File) || cv.size === 0) return { error: "Please attach your CV." };
  if (cv.size > 4 * 1024 * 1024) return { error: "Your CV must be 4 MB or smaller." };
  if (!/\.(pdf|docx?)$/i.test(cv.name)) return { error: "Please upload a PDF or Word document." };

  const db = publicClient();
  if (db) {
    const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${cv.name.replace(/[^\w.-]/g, "_")}`;
    const up = await db.storage.from("cvs").upload(path, cv, { contentType: cv.type || "application/octet-stream" });
    if (up.error) return { error: "We couldn't upload your CV. Please try again." };
    const { error } = await db.from("job_applications").insert({
      full_name: get("full_name"),
      email,
      phone: get("phone") || null,
      cv_path: path,
      cover_note: [get("role") ? `Role: ${get("role")}` : "Talent pool", get("area") && `Area: ${get("area")}`, get("cover_note")]
        .filter(Boolean)
        .join("\n\n"),
    });
    if (error) return { error: "Something went wrong. Please try again." };
  }
  return { ok: true };
}
