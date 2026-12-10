"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { submitLead, type FormState } from "@/app/actions";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-brand-blue focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}

export function LeadForm({
  kind,
  sourcePage,
  topics,
  products,
  defaultProduct,
  submitLabel,
}: {
  kind: "contact" | "demo";
  sourcePage: string;
  /** Contact page enquiry tabs. */
  topics?: string[];
  /** Demo page product list. */
  products?: { slug: string; title: string }[];
  defaultProduct?: string;
  submitLabel: string;
}) {
  const router = useRouter();
  const [state, action, pending] = useActionState<FormState, FormData>(submitLead, null);
  const [topic, setTopic] = useState(topics?.[0] ?? "");
  const params = useSearchParams();
  const fromUrl = products?.find((p) => p.slug === params.get("product"))?.title;

  useEffect(() => {
    if (state?.ok) router.push("/thank-you");
  }, [state, router]);

  return (
    <form action={action} className="flex flex-col gap-5">
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="source_page" value={sourcePage} />

      {topics && (
        <div role="radiogroup" aria-label="Type of enquiry" className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={topic === t}
              onClick={() => setTopic(t)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                topic === t ? "bg-brand-blue text-white" : "border border-line bg-white text-ink hover:border-brand-blue"
              }`}
            >
              {t}
            </button>
          ))}
          <input type="hidden" name="interest" value={topic} />
        </div>
      )}

      {products && (
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Product">
            <select name="interest" required defaultValue={fromUrl ?? defaultProduct ?? ""} className={field}>
              <option value="" disabled>
                Select a product
              </option>
              {products.map((p) => (
                <option key={p.slug} value={p.title}>
                  {p.title}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Organisation type">
            <input name="organisation_type" placeholder="Hospital, clinic, pharmacy, gym or spa" className={field} />
          </Field>
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full name">
          <input name="full_name" required autoComplete="name" placeholder="Your name" className={field} />
        </Field>
        <Field label={kind === "demo" ? "Organisation" : "Organisation (optional)"}>
          <input
            name="organisation"
            required={kind === "demo"}
            autoComplete="organization"
            placeholder="Organisation name"
            className={field}
          />
        </Field>
        <Field label={kind === "demo" ? "Work email" : "Email"}>
          <input name="email" type="email" required autoComplete="email" placeholder="name@email.com" className={field} />
        </Field>
        <Field label="Phone">
          <input name="phone" type="tel" autoComplete="tel" placeholder="+234" className={field} />
        </Field>
      </div>

      <Field label={kind === "demo" ? "What would you like to see?" : "Message"}>
        <textarea
          name="message"
          rows={5}
          required={kind === "contact"}
          placeholder={kind === "demo" ? "Your needs or use case" : "How can we help?"}
          className={field}
        />
      </Field>

      <label className="flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" name="consent" required className="mt-0.5 size-4 accent-brand-blue" />
        <span>
          I agree to Momentum Healthcare processing my details as set out in the{" "}
          <Link href="/privacy-policy" className="text-brand-blue underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {state?.error && (
        <p role="alert" className="text-sm text-brand-red">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-fit rounded-full bg-brand-blue px-6 py-3 font-medium text-white hover:bg-[#023d8c] disabled:opacity-60"
      >
        {pending ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}
