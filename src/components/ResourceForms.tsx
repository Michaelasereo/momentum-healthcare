"use client";

import Link from "next/link";
import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { requestReport, submitApplication, type FormState } from "@/app/actions";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm placeholder:text-muted/70 focus:border-brand-blue focus:outline-none";

function L({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}

function Consent({ text }: { text: React.ReactNode }) {
  return (
    <label className="flex items-start gap-3 text-sm text-muted">
      <input type="checkbox" name="consent" required className="mt-0.5 size-4 accent-brand-blue" />
      <span>{text}</span>
    </label>
  );
}

const privacy = (
  <Link href="/privacy-policy" className="text-brand-blue underline">
    Privacy Policy
  </Link>
);

function Done({ title, body, children }: { title: string; body: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3" role="status">
      <CheckCircle2 className="size-8 text-brand-green" aria-hidden />
      <p className="text-lg font-semibold">{title}</p>
      <p className="text-sm text-muted">{body}</p>
      {children}
    </div>
  );
}

export function ReportForm({ report, fileUrl, sourcePage }: { report: string; fileUrl?: string | null; sourcePage: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(requestReport, null);
  if (state?.ok)
    return (
      <Done title="Thank you" body="We have emailed the PDF to you.">
        {fileUrl && (
          <a href={fileUrl} className="rounded-full bg-brand-blue px-5 py-3 text-sm font-medium text-white" download>
            Download now
          </a>
        )}
      </Done>
    );
  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="report" value={report} />
      <input type="hidden" name="source_page" value={sourcePage} />
      <L label="Full name">
        <input name="full_name" required autoComplete="name" placeholder="Your name" className={field} />
      </L>
      <L label="Work email">
        <input name="email" type="email" required autoComplete="email" placeholder="name@organisation.com" className={field} />
      </L>
      <L label="Organisation">
        <input name="organisation" autoComplete="organization" placeholder="Organisation name" className={field} />
      </L>
      <L label="Role">
        <select name="role" defaultValue="" className={field}>
          <option value="" disabled>
            Select your role
          </option>
          {["Hospital or clinic leadership", "Clinician", "Administrator or manager", "Pharmacist", "Researcher or student", "Investor or partner", "Other"].map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </L>
      <Consent text={<>I agree to Momentum Healthcare processing my details as set out in the {privacy}.</>} />
      <label className="flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" name="updates" className="mt-0.5 size-4 accent-brand-blue" />
        <span>Send me occasional updates (optional).</span>
      </label>
      {state?.error && <p role="alert" className="text-sm text-brand-red">{state.error}</p>}
      <button disabled={pending} className="rounded-full bg-brand-blue py-3 font-medium text-white disabled:opacity-60">
        {pending ? "Sending…" : "Download report"}
      </button>
      <p className="text-xs text-muted">We will email the PDF to you. You can unsubscribe at any time.</p>
    </form>
  );
}

export function ApplicationForm({ role, areas }: { role?: string; areas?: string[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(submitApplication, null);
  if (state?.ok)
    return (
      <Done
        title={role ? "Application received" : "CV received"}
        body={role ? "Thank you for applying. We will be in touch about next steps." : "Thank you. We will contact you when a suitable role opens."}
      />
    );
  return (
    <form action={action} className="flex flex-col gap-4">
      {role && <input type="hidden" name="role" value={role} />}
      <L label="Full name">
        <input name="full_name" required autoComplete="name" placeholder="Your name" className={field} />
      </L>
      <L label="Email">
        <input name="email" type="email" required autoComplete="email" placeholder="name@email.com" className={field} />
      </L>
      {!role && (
        <L label="Phone">
          <input name="phone" type="tel" autoComplete="tel" placeholder="+234" className={field} />
        </L>
      )}
      {areas && (
        <L label="Area of interest">
          <select name="area" defaultValue="" className={field}>
            <option value="" disabled>
              Select an area
            </option>
            {areas.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </L>
      )}
      <L label="CV (PDF or Word, max 4 MB)">
        <input
          name="cv"
          type="file"
          required
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="w-full rounded-xl border border-dashed border-line bg-surface px-4 py-3 text-sm file:mr-3 file:rounded-full file:border-0 file:bg-brand-blue file:px-4 file:py-1.5 file:text-white"
        />
      </L>
      {role && (
        <L label="Cover note (optional)">
          <textarea name="cover_note" rows={4} placeholder="A few lines about you" className={field} />
        </L>
      )}
      <Consent
        text={
          role ? (
            <>I agree to the {privacy}.</>
          ) : (
            <>I agree that Momentum Healthcare may store my CV for 12 months for future roles, as set out in the {privacy}.</>
          )
        }
      />
      {state?.error && <p role="alert" className="text-sm text-brand-red">{state.error}</p>}
      <button disabled={pending} className="w-fit rounded-full bg-brand-blue px-6 py-3 font-medium text-white disabled:opacity-60">
        {pending ? "Sending…" : role ? "Submit application" : "Submit CV"}
      </button>
    </form>
  );
}
