import { getSettings } from "@/lib/settings";
import { site } from "@/lib/site";

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Branded, plain HTML email shell (table layout for mail clients). */
async function layout(heading: string, paragraphs: string[], cta?: { label: string; href: string }) {
  const st = await getSettings();
  const body = paragraphs.map((p) => `<p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#4a5a73">${p}</p>`).join("");
  const button = cta
    ? `<p style="margin:8px 0 24px"><a href="${esc(cta.href)}" style="display:inline-block;background:#034caf;color:#ffffff;text-decoration:none;padding:12px 22px;border-radius:999px;font-size:14px;font-weight:600">${esc(cta.label)}</a></p>`
    : "";
  return `<!doctype html><html><body style="margin:0;background:#f4f7fb;font-family:Inter,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7fb;padding:32px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;padding:32px">
<tr><td><img src="${site.url}/momentum-wordmark.png" alt="Momentum Healthcare" width="160" style="display:block;margin-bottom:28px"/>
<h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#0b1b33">${heading}</h1>${body}${button}
<p style="margin:24px 0 0;padding-top:20px;border-top:1px solid #dde4ef;font-size:13px;line-height:1.6;color:#4a5a73">Momentum Healthcare · ${esc(st.address)}<br/>${esc(st.phone)} · <a href="mailto:${esc(st.email)}" style="color:#034caf">${esc(st.email)}</a></p>
</td></tr></table></td></tr></table></body></html>`;
}

/**
 * Sends through Resend when RESEND_API_KEY and EMAIL_FROM are set; otherwise does nothing.
 * Never throws: a failed confirmation email must not fail the visitor's form.
 */
async function send(to: string, subject: string, html: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return;
  try {
    const st = await getSettings();
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject, html, reply_to: st.email }),
      signal: AbortSignal.timeout(6000),
    });
  } catch {
    /* ignore */
  }
}

const first = (name: string) => esc(name.split(/\s+/)[0] || name);

export async function sendLeadConfirmation(kind: "demo" | "contact", name: string, email: string, interest?: string | null) {
  if (kind === "demo") {
    const st = await getSettings();
    return send(email, "We've received your demo request", await layout(
      `Thanks, ${first(name)}. Your demo request is in.`,
      [
        `A member of our team will contact you within one working day to arrange a demo${interest ? ` of <strong>${esc(interest)}</strong>` : ""}.`,
        st.calendlyUrl ? "If you'd rather pick a time now, you can book straight into our calendar." : "",
      ].filter(Boolean),
      st.calendlyUrl ? { label: "Book a time", href: st.calendlyUrl } : undefined,
    ));
  }
  return send(email, "We've received your message", await layout(
    `Thanks for getting in touch, ${first(name)}.`,
    ["We've received your message and a member of our team will reply within one working day.", "If it's urgent, call us on the number below."],
  ));
}

export async function sendReportEmail(name: string, email: string, report: string, fileUrl?: string | null) {
  return send(email, `Your copy of ${report}`, await layout(
    `Here's your copy, ${first(name)}.`,
    [`Thanks for requesting <strong>${esc(report)}</strong>.`, fileUrl ? "Use the button below to download it any time." : "Our team will send the file to you shortly."],
    fileUrl ? { label: "Download the report", href: fileUrl } : undefined,
  ));
}

export async function sendApplicationConfirmation(name: string, email: string, role?: string | null) {
  return send(email, role ? `We've received your application for ${role}` : "We've received your CV", await layout(
    `Thanks for applying, ${first(name)}.`,
    [
      role ? `We've received your application for <strong>${esc(role)}</strong>.` : "We've added your CV to our talent pool and will contact you when a suitable role opens.",
      "Our team reviews every application. If your experience matches what we need, we'll contact you to arrange the next step.",
    ],
  ));
}
