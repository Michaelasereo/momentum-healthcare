"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { browserClient } from "@/lib/supabase/client";

/** Landing page for invitation and password-reset emails. */
export default function SetPassword() {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const db = browserClient();
    (async () => {
      const url = new URL(window.location.href);
      const code = url.searchParams.get("code");
      const hash = new URLSearchParams(url.hash.slice(1));
      if (code) {
        const { error } = await db.auth.exchangeCodeForSession(code);
        if (error) return setError("This link has expired. Ask an admin to send a new invitation.");
      } else if (hash.get("access_token") && hash.get("refresh_token")) {
        await db.auth.setSession({ access_token: hash.get("access_token")!, refresh_token: hash.get("refresh_token")! });
      }
      const { data } = await db.auth.getUser();
      if (!data.user) return setError("This link has expired. Ask an admin to send a new invitation.");
      setReady(true);
    })();
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const pw = String(f.get("password"));
    if (pw.length < 8) return setError("Use at least 8 characters.");
    if (pw !== String(f.get("confirm"))) return setError("The passwords don't match.");
    setPending(true);
    const { error } = await browserClient().auth.updateUser({ password: pw });
    setPending(false);
    if (error) return setError(error.message);
    window.location.href = "/admin";
  }

  const field = "w-full rounded-xl border border-line px-4 py-3 text-sm focus:border-brand-blue focus:outline-none";
  return (
    <div className="grid min-h-screen place-items-center bg-surface p-6">
      <div className="flex w-full max-w-sm flex-col gap-6 rounded-2xl bg-white p-8">
        <Image src="/momentum-wordmark.png" alt="Momentum Healthcare" width={418} height={76} className="h-7 w-auto self-start" />
        <h1 className="text-2xl font-semibold">Set your password</h1>
        {error && <p role="alert" className="text-sm text-brand-red">{error}</p>}
        {ready && (
          <form onSubmit={submit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-sm font-medium">New password<input name="password" type="password" required autoComplete="new-password" className={field} /></label>
            <label className="flex flex-col gap-1.5 text-sm font-medium">Confirm password<input name="confirm" type="password" required autoComplete="new-password" className={field} /></label>
            <button disabled={pending} className="rounded-full bg-brand-blue py-3 font-medium text-white disabled:opacity-60">{pending ? "Saving…" : "Save and sign in"}</button>
          </form>
        )}
        {!ready && !error && <p className="text-sm text-muted">Checking your link…</p>}
      </div>
    </div>
  );
}
