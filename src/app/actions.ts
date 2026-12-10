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
