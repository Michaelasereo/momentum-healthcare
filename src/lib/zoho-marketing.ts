/**
 * Zoho Marketing Plus (Marketing Automation) — adds website leads and newsletter
 * sign-ups to Zoho lists through the official `listsubscribe` API.
 *
 * Configure with these environment variables (Vercel → Settings → Environment Variables):
 *   ZOHO_MA_CLIENT_ID, ZOHO_MA_CLIENT_SECRET, ZOHO_MA_REFRESH_TOKEN  – from a Zoho API Console "Self Client"
 *       (scope: ZohoMarketingAutomation.lead.CREATE-UPDATE)
 *   ZOHO_MA_DC            – Zoho data centre domain: "com" (default), "eu", "in", "com.au"…
 *   ZOHO_MA_LIST_LEADS    – list key for demo / contact / report leads
 *   ZOHO_MA_LIST_NEWSLETTER – list key for newsletter sign-ups (falls back to the leads list)
 */
const dc = () => process.env.ZOHO_MA_DC || "com";

export function zohoMarketingConfigured() {
  return Boolean(process.env.ZOHO_MA_CLIENT_ID && process.env.ZOHO_MA_CLIENT_SECRET && process.env.ZOHO_MA_REFRESH_TOKEN && process.env.ZOHO_MA_LIST_LEADS);
}

let token: { value: string; expires: number } | null = null;

async function accessToken() {
  if (token && token.expires > Date.now() + 60_000) return token.value;
  const body = new URLSearchParams({
    grant_type: "refresh_token",
    client_id: process.env.ZOHO_MA_CLIENT_ID!,
    client_secret: process.env.ZOHO_MA_CLIENT_SECRET!,
    refresh_token: process.env.ZOHO_MA_REFRESH_TOKEN!,
  });
  const res = await fetch(`https://accounts.zoho.${dc()}/oauth/v2/token`, { method: "POST", body, signal: AbortSignal.timeout(5000) });
  const json = (await res.json()) as { access_token?: string; expires_in?: number; error?: string };
  if (!json.access_token) throw new Error(`Zoho token error: ${json.error ?? res.status}`);
  token = { value: json.access_token, expires: Date.now() + (json.expires_in ?? 3600) * 1000 };
  return token.value;
}

export type ZohoLead = {
  email: string;
  name?: string | null;
  phone?: string | null;
  company?: string | null;
  source: string;
  list?: "leads" | "newsletter";
};

/** Subscribe a lead to the configured list. Returns true when Zoho accepted it. */
export async function subscribeToZohoMarketing(lead: ZohoLead): Promise<boolean> {
  const listkey = lead.list === "newsletter" ? process.env.ZOHO_MA_LIST_NEWSLETTER || process.env.ZOHO_MA_LIST_LEADS : process.env.ZOHO_MA_LIST_LEADS;
  if (!listkey) return false;
  const [first, ...rest] = (lead.name ?? "").trim().split(/\s+/);
  const leadinfo: Record<string, string> = { "Lead Email": lead.email };
  if (first) leadinfo["First Name"] = first;
  if (rest.length) leadinfo["Last Name"] = rest.join(" ");
  if (lead.phone) leadinfo["Phone"] = lead.phone;
  if (lead.company) leadinfo["Company Name"] = lead.company;

  const body = new URLSearchParams({ resfmt: "JSON", listkey, leadinfo: JSON.stringify(leadinfo), sources: `Website – ${lead.source}` });
  const res = await fetch(`https://marketingautomation.zoho.${dc()}/api/v1/json/listsubscribe`, {
    method: "POST",
    headers: { Authorization: `Zoho-oauthtoken ${await accessToken()}`, "content-type": "application/x-www-form-urlencoded" },
    body,
    signal: AbortSignal.timeout(6000),
  });
  const json = (await res.json().catch(() => ({}))) as { status?: string; code?: string | number; message?: string };
  if (json.status !== "success") console.error("Zoho Marketing listsubscribe failed", json.code, json.message);
  return json.status === "success";
}
