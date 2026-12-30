"use server";

import { getReport } from "@/lib/content";
import { sendApplicationConfirmation, sendLeadConfirmation, sendReportEmail } from "@/lib/email";
import { publicClient } from "@/lib/supabase/public";
import { subscribeToZohoMarketing, zohoMarketingConfigured } from "@/lib/zoho-marketing";

export type FormState = { ok?: boolean; error?: string } | null;

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export type ZohoStatus = "synced" | "failed" | "not_configured";

/**
 * Hand-off to Zoho. Uses Zoho Marketing Plus (lib/zoho-marketing.ts) when configured,
 * and/or a webhook (ZOHO_WEBHOOK_URL, e.g. a Zoho Flow or CRM webform). Never blocks the visitor.
 */
async function forwardToZoho(payload: Record<string, unknown>): Promise<ZohoStatus> {
  const url = process.env.ZOHO_WEBHOOK_URL;
  let marketing: ZohoStatus = "not_configured";
  if (zohoMarketingConfigured() && typeof payload.email === "string") {
    try {
      const ok = await subscribeToZohoMarketing({
        email: payload.email,
        name: (payload.full_name ?? payload.name) as string | undefined,
        phone: payload.phone as string | undefined,
        company: (payload.organisation as string | undefined) || undefined,
        source: String(payload.type ?? "form"),
        list: payload.type === "newsletter" ? "newsletter" : "leads",
      });
      marketing = ok ? "synced" : "failed";
    } catch (e) {
      console.error(e);
      marketing = "failed";
    }
  }
  if (!url) return marketing;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(5000),
    });
    return res.ok && marketing !== "failed" ? "synced" : "failed";
  } catch {
    return "failed";
  }
}

/** Insert a lead with its Zoho status; falls back if the zoho_status column isn't migrated yet. */
async function insertLead(db: NonNullable<ReturnType<typeof publicClient>>, row: Record<string, unknown>, zoho: ZohoStatus) {
  const first = await db.from("leads").insert({ ...row, zoho_status: zoho });
  if (first.error && /zoho_status/.test(first.error.message)) return db.from("leads").insert(row);
  return first;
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
  const zoho = await forwardToZoho({ type: lead.kind, ...lead });
  const db = publicClient();
  if (db) {
    const { error } = await insertLead(db, lead, zoho);
    if (error) return { error: "Something went wrong. Please try again." };
  }
  await sendLeadConfirmation(lead.kind as "demo" | "contact", lead.full_name, lead.email, lead.interest);
  return { ok: true };
}

/** Gated report download: records the lead, then the page reveals the file link. */
export async function requestReport(_: FormState, formData: FormData): Promise<FormState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const email = get("email").toLowerCase();
  if (!get("full_name") || !isEmail(email)) return { error: "Please add your name and a valid work email." };
  if (formData.get("consent") !== "on") return { error: "Please agree to the Privacy Policy." };
  const zoho = await forwardToZoho({ type: "report", email, name: get("full_name"), organisation: get("organisation"), report: get("report") });
  const db = publicClient();
  if (db) {
    await insertLead(db, {
      kind: "contact",
      full_name: get("full_name"),
      email,
      organisation: get("organisation") || null,
      interest: `Report download: ${get("report")}`,
      message: [get("role") && `Role: ${get("role")}`, formData.get("updates") === "on" ? "Opted in to updates" : ""].filter(Boolean).join("\n") || null,
      source_page: get("source_page") || null,
    }, zoho);
    if (formData.get("updates") === "on") await db.from("newsletter_subscribers").insert({ email });
  }
  const slug = get("source_page").match(/^\/reports\/([\w-]+)/)?.[1];
  const report = slug ? await getReport(slug) : null;
  await sendReportEmail(get("full_name"), email, get("report"), report?.fileUrl);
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
  await sendApplicationConfirmation(get("full_name"), email, get("role") || null);
  return { ok: true };
}
