"use client";

import Link from "next/link";
import { useState } from "react";
import { browserClient } from "@/lib/supabase/client";

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const email = String(new FormData(e.currentTarget).get("email"));
    await browserClient().auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/admin/login/set-password` });
    setPending(false);
    setSent(true);
  }
  return (
    <div className="grid min-h-screen place-items-center bg-surface p-6">
      <div className="flex w-full max-w-sm flex-col gap-5 rounded-2xl bg-white p-8">
        <h1 className="text-2xl font-semibold">Reset your password</h1>
        {sent ? (
          <p className="text-sm text-muted">If that email belongs to a staff account, a reset link is on its way. Check your inbox.</p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              Email
              <input name="email" type="email" required className="w-full rounded-xl border border-line px-4 py-3 text-sm focus:border-brand-blue focus:outline-none" />
            </label>
            <button disabled={pending} className="rounded-full bg-brand-blue py-3 font-medium text-white disabled:opacity-60">{pending ? "Sending…" : "Send reset link"}</button>
          </form>
        )}
        <Link href="/admin/login" className="text-sm font-medium text-brand-blue">Back to sign in</Link>
      </div>
    </div>
  );
}
